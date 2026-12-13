from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from apps.alunos.models import Aluno

from .models import Conta

User = get_user_model()


def criar_usuario(username, tipo, **extra):
    user = User.objects.create_user(username=username, password="senha-forte-123", email=f"{username}@ex.com")
    Conta.objects.create(usuario=user, nome=username.title(), email=f"{username}@ex.com", tipo=tipo, **extra)
    return user


class LoginETests(TestCase):
    def test_login_abre_na_raiz_e_autentica(self):
        criar_usuario("prof", Conta.TIPO_PROFESSOR)
        self.assertEqual(self.client.get("/").status_code, 200)
        resposta = self.client.post("/", {"username": "prof", "password": "senha-forte-123"})
        self.assertRedirects(resposta, reverse("index"), fetch_redirect_response=False)

    def test_senha_errada_mostra_erro(self):
        criar_usuario("prof", Conta.TIPO_PROFESSOR)
        resposta = self.client.post("/", {"username": "prof", "password": "errada"})
        self.assertEqual(resposta.status_code, 200)
        self.assertTrue(resposta.context["form"].errors)

    def test_conta_desativada_nao_entra(self):
        criar_usuario("inativo", Conta.TIPO_PROFESSOR, ativo=False)
        resposta = self.client.post("/", {"username": "inativo", "password": "senha-forte-123"})
        self.assertEqual(resposta.status_code, 200)

    def test_inicio_exige_login(self):
        resposta = self.client.get(reverse("index"))
        self.assertRedirects(
            resposta,
            f"{reverse('login')}?next={reverse('index')}",
            fetch_redirect_response=False,
        )

        criar_usuario("logado", Conta.TIPO_PROFESSOR)
        self.client.login(username="logado", password="senha-forte-123")
        self.assertEqual(self.client.get(reverse("index")).status_code, 200)

    def test_cadastro_exibe_cinco_perfis_publicos_sem_admin(self):
        resposta = self.client.get(reverse("cadastro"))

        self.assertEqual(resposta.status_code, 200)
        for tipo, rotulo in Conta.TIPOS:
            if tipo in Conta.TIPOS_CADASTRO:
                self.assertContains(resposta, f'<option value="{tipo}">{rotulo}</option>')
        self.assertContains(resposta, "Selecione seu perfil")
        self.assertNotContains(resposta, "Administrador(a)")

    def test_cadastro_nao_renderiza_sidebar_ou_seus_controles(self):
        resposta = self.client.get(reverse("cadastro"))

        self.assertNotContains(resposta, 'id="sidebar"')
        self.assertNotContains(resposta, 'aria-label="Abrir menu de navegação"')
        self.assertNotContains(resposta, 'aria-label="Recolher menu lateral"')

    def test_cadastro_cria_conta_e_nao_aceita_admin(self):
        dados = {
            "nome": "Maria Souza", "email": "maria@ex.com", "username": "maria", "tipo": "admin",
            "senha1": "senha-forte-123", "senha2": "senha-forte-123",
        }
        self.assertEqual(self.client.post(reverse("cadastro"), dados).status_code, 200)  # tipo inválido
        for tipo in Conta.TIPOS_CADASTRO:
            dados["tipo"] = tipo
            dados["email"] = f"{tipo}@ex.com"
            dados["username"] = tipo
            self.assertEqual(self.client.post(reverse("cadastro"), dados).status_code, 302)
            self.assertEqual(Conta.objects.get(email=dados["email"]).tipo, tipo)
            self.client.logout()


class PermissoesTests(TestCase):
    def test_paginas_exigem_login(self):
        for nome in ("index", "painel", "alunos_lista", "avaliacoes_lista", "relatorios_lista", "jogos_lista"):
            resposta = self.client.get(reverse(nome))
            self.assertEqual(resposta.status_code, 302, nome)
            self.assertIn("/?next=", resposta["Location"])

    def test_estudante_nao_acessa_area_de_adultos(self):
        criar_usuario("kid", Conta.TIPO_ESTUDANTE)
        self.client.login(username="kid", password="senha-forte-123")
        for nome in ("alunos_lista", "avaliacoes_lista", "relatorios_lista", "contas_lista"):
            self.assertEqual(self.client.get(reverse(nome)).status_code, 403, nome)
        self.assertEqual(self.client.get(reverse("minha_area")).status_code, 200)
        self.assertEqual(self.client.get("/fluencia/").status_code, 403)  # ferramenta de profissional
        self.assertEqual(self.client.get("/tabuada/").status_code, 200)

    def test_so_admin_gerencia_contas(self):
        criar_usuario("prof", Conta.TIPO_PROFESSOR)
        self.client.login(username="prof", password="senha-forte-123")
        self.assertEqual(self.client.get(reverse("contas_lista")).status_code, 403)

    def test_professor_nao_ve_aluno_de_outro(self):
        a = criar_usuario("prof_a", Conta.TIPO_PROFESSOR)
        criar_usuario("prof_b", Conta.TIPO_PROFESSOR)
        aluno = Aluno.objects.create(nome="Ana", idade=7, criado_por=a)
        self.client.login(username="prof_b", password="senha-forte-123")
        self.assertEqual(self.client.get(reverse("aluno_detalhe", args=[aluno.pk])).status_code, 404)
        self.client.login(username="prof_a", password="senha-forte-123")
        self.assertEqual(self.client.get(reverse("aluno_detalhe", args=[aluno.pk])).status_code, 200)

    def test_atividade_inexistente_da_404(self):
        criar_usuario("prof", Conta.TIPO_PROFESSOR)
        self.client.login(username="prof", password="senha-forte-123")
        self.assertEqual(self.client.get("/nao-existe/").status_code, 404)
