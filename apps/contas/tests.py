from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from apps.alunos.models import Aluno
from apps.avaliacoes.models import Avaliacao
from apps.jogos.models import Jogo
from apps.organizacoes.models import Organizacao
from apps.relatorios.models import Relatorio

from .models import Conta

User = get_user_model()
PASSWORD = "S3nh@Forte!2026-Privada"


def criar_conta(username, tipo, **conta_extra):
    email = f"{username}@example.com"
    user = User.objects.create_user(username=username, email=email, password=PASSWORD)
    conta = Conta.objects.create(
        usuario=user,
        nome=username.title(),
        email=email,
        tipo=tipo,
        **conta_extra,
    )
    return user, conta


class AutenticacaoTests(TestCase):
    def dados_cadastro(self, username, tipo):
        return {
            "nome": f"Pessoa {username}",
            "username": username,
            "email": f"{username}@example.com",
            "tipo": tipo,
            "senha1": PASSWORD,
            "senha2": PASSWORD,
        }

    def test_pagina_inicial_exige_login(self):
        resposta = self.client.get(reverse("index"))
        self.assertEqual(resposta.status_code, 302)
        self.assertTrue(resposta.url.startswith(reverse("login")))

        user, _ = criar_conta("home-logada", Conta.TIPO_PAI)
        self.client.force_login(user)
        self.assertEqual(self.client.get(reverse("index")).status_code, 200)

    def test_cadastro_exibe_todos_os_perfis_publicos_sem_admin(self):
        resposta = self.client.get(reverse("cadastro"))

        self.assertEqual(resposta.status_code, 200)
        for tipo, label in Conta.TIPOS:
            if tipo in Conta.TIPOS_CADASTRO:
                self.assertContains(resposta, f'<option value="{tipo}">{label}</option>')
        self.assertContains(resposta, "Selecione seu perfil")
        self.assertNotContains(resposta, "Administrador")

    def test_cadastro_publico_cria_os_cinco_papeis_comuns(self):
        for index, tipo in enumerate(Conta.TIPOS_CADASTRO):
            username = f"novo{index}"
            resposta = self.client.post(reverse("cadastro"), self.dados_cadastro(username, tipo))
            self.assertEqual(resposta.status_code, 302, tipo)
            conta = Conta.objects.get(usuario__username=username)
            self.assertEqual(conta.tipo, tipo)
            self.assertFalse(conta.usuario.is_staff)
            self.client.logout()

    def test_cadastro_publico_nao_pode_criar_admin(self):
        resposta = self.client.post(reverse("cadastro"), self.dados_cadastro("nao-admin", Conta.TIPO_ADMIN))
        self.assertEqual(resposta.status_code, 200)
        self.assertIn("tipo", resposta.context["form"].errors)
        self.assertFalse(User.objects.filter(username="nao-admin").exists())

    def test_usuario_existente_sem_perfil_nao_ganha_um_automaticamente(self):
        User.objects.create_user(username="existente", password=PASSWORD)

        resposta = self.client.post(
            reverse("login"),
            {"username": "existente", "password": PASSWORD},
        )

        self.assertRedirects(resposta, reverse("perfil_pendente"), fetch_redirect_response=False)
        self.assertFalse(Conta.objects.filter(usuario__username="existente").exists())
        resposta = self.client.get(reverse("alunos_lista"))
        self.assertRedirects(resposta, reverse("perfil_pendente"), fetch_redirect_response=False)

    def test_conta_inativa_nao_pode_entrar(self):
        criar_conta("inativo", Conta.TIPO_PAI, ativo=False)

        resposta = self.client.post(
            reverse("login"),
            {"username": "inativo", "password": PASSWORD},
        )

        self.assertEqual(resposta.status_code, 200)
        self.assertTrue(resposta.context["form"].errors)

    def test_logout_exige_post_e_encera_sessao(self):
        user, _ = criar_conta("sair", Conta.TIPO_PAI)
        self.client.force_login(user)

        resposta = self.client.post(reverse("logout"))

        self.assertRedirects(resposta, reverse("login"), fetch_redirect_response=False)
        self.assertEqual(self.client.get(reverse("alunos_lista")).status_code, 302)


class IsolamentoDeDadosTests(TestCase):
    def setUp(self):
        self.pai_a, self.conta_a = criar_conta("pai-a", Conta.TIPO_PAI)
        self.pai_b, self.conta_b = criar_conta("pai-b", Conta.TIPO_PAI)
        self.aluno_a = Aluno.objects.create(nome="Ana", idade=7, criado_por=self.pai_a)
        self.aluno_b = Aluno.objects.create(nome="Bia", idade=8, criado_por=self.pai_b)
        self.avaliacao_a = Avaliacao.objects.create(aluno=self.aluno_a, nome="Leitura", nota=8)
        self.avaliacao_b = Avaliacao.objects.create(aluno=self.aluno_b, nome="Escrita", nota=7)
        self.jogo_a = Jogo.objects.create(aluno=self.aluno_a, nome="Memória")
        self.jogo_b = Jogo.objects.create(aluno=self.aluno_b, nome="Tabuada")
        self.relatorio_a = Relatorio.objects.create(aluno=self.aluno_a, titulo="Resumo Ana")
        self.relatorio_b = Relatorio.objects.create(aluno=self.aluno_b, titulo="Resumo Bia")
        self.organizacao = Organizacao.objects.create(nome="Escola")

    def test_rotas_com_dados_privados_exigem_login(self):
        urls = [
            reverse("alunos_lista"),
            reverse("avaliacoes_lista"),
            reverse("jogos_lista"),
            reverse("relatorios_lista"),
            reverse("contas_lista"),
            reverse("organizacoes_lista"),
        ]

        for url in urls:
            with self.subTest(url=url):
                resposta = self.client.get(url)
                self.assertEqual(resposta.status_code, 302)
                self.assertIn(reverse("login"), resposta.url)

    def test_usuario_acessa_apenas_alunos_e_registros_proprios(self):
        self.client.force_login(self.pai_a)
        rotas_proprias = [
            reverse("aluno_detalhe", args=[self.aluno_a.pk]),
            reverse("avaliacao_detalhe", args=[self.avaliacao_a.pk]),
            reverse("jogo_detalhe", args=[self.jogo_a.pk]),
            reverse("relatorio_detalhe", args=[self.relatorio_a.pk]),
            reverse("conta_detalhe", args=[self.conta_a.pk]),
        ]
        rotas_de_outra_pessoa = [
            reverse("aluno_detalhe", args=[self.aluno_b.pk]),
            reverse("avaliacao_detalhe", args=[self.avaliacao_b.pk]),
            reverse("jogo_detalhe", args=[self.jogo_b.pk]),
            reverse("relatorio_detalhe", args=[self.relatorio_b.pk]),
            reverse("conta_detalhe", args=[self.conta_b.pk]),
        ]

        for url in rotas_proprias:
            with self.subTest(url=url):
                self.assertEqual(self.client.get(url).status_code, 200)
        for url in rotas_de_outra_pessoa:
            with self.subTest(url=url):
                self.assertEqual(self.client.get(url).status_code, 404)

    def test_aluno_acessa_somente_o_registro_vinculado(self):
        aluno_user, _ = criar_conta("aluna-ana", Conta.TIPO_ALUNO)
        perfil = Aluno.objects.create(nome="Ana vinculada", idade=7, criado_por=self.pai_a, usuario=aluno_user)
        self.client.force_login(aluno_user)

        self.assertEqual(self.client.get(reverse("aluno_detalhe", args=[perfil.pk])).status_code, 200)
        self.assertEqual(self.client.get(reverse("aluno_detalhe", args=[self.aluno_b.pk])).status_code, 404)

    def test_aluno_sem_vinculo_nao_acessa_dados(self):
        aluno_user, _ = criar_conta("aluno-sem-vinculo", Conta.TIPO_ALUNO)
        self.client.force_login(aluno_user)

        resposta = self.client.get(reverse("alunos_lista"))

        self.assertRedirects(resposta, reverse("perfil_pendente"), fetch_redirect_response=False)

    def test_admin_acessa_dados_de_todos(self):
        admin = User.objects.create_superuser(
            username="admin-total",
            email="admin-total@example.com",
            password=PASSWORD,
        )
        self.client.force_login(admin)

        self.assertEqual(self.client.get(reverse("aluno_detalhe", args=[self.aluno_b.pk])).status_code, 200)
        self.assertEqual(self.client.get(reverse("avaliacao_detalhe", args=[self.avaliacao_b.pk])).status_code, 200)
        self.assertEqual(self.client.get(reverse("organizacoes_lista")).status_code, 200)

    def test_organizacoes_sao_restritas_a_admin(self):
        self.client.force_login(self.pai_a)

        self.assertEqual(self.client.get(reverse("organizacoes_lista")).status_code, 403)
        self.assertEqual(
            self.client.get(reverse("organizacao_detalhe", args=[self.organizacao.pk])).status_code,
            403,
        )
