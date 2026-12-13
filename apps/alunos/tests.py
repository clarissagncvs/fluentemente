from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.urls import reverse

from apps.contas.models import Conta
from .models import Aluno

User = get_user_model()
PASSWORD = "S3nh@Forte!2026-Privada"


class AlunoModelTests(TestCase):
    def test_idade_fora_da_faixa_gera_erro(self):
        aluno = Aluno(nome="Maria", idade=25)

        with self.assertRaises(ValidationError):
            aluno.full_clean()

    def test_idade_valida_passa(self):
        aluno = Aluno(nome="João", idade=8)

        aluno.full_clean()

        self.assertEqual(aluno.esta_em_idade_escolar(), True)


class CriacaoAlunoTests(TestCase):
    def setUp(self):
        self.pai = User.objects.create_user(username="pai", password=PASSWORD, email="pai@example.com")
        Conta.objects.create(usuario=self.pai, nome="Pai", email="pai@example.com", tipo=Conta.TIPO_PAI)

    def test_pai_cria_aluno_com_conta_vinculada_e_dono_correto(self):
        self.client.force_login(self.pai)

        resposta = self.client.post(
            reverse("aluno_novo"),
            {
                "nome": "Criança",
                "idade": 8,
                "serie": "2º ano",
                "observacoes": "",
                "usuario_aluno": "crianca",
                "email_aluno": "",
                "senha1": PASSWORD,
                "senha2": PASSWORD,
            },
        )

        self.assertEqual(resposta.status_code, 200)
        aluno = Aluno.objects.get(nome="Criança")
        self.assertEqual(aluno.criado_por, self.pai)
        self.assertEqual(aluno.usuario.username, "crianca")
        self.assertEqual(aluno.usuario.conta.tipo, Conta.TIPO_ALUNO)
        self.assertEqual(aluno.usuario.email, "")

    def test_aluno_nao_pode_criar_outro_aluno(self):
        estudante = User.objects.create_user(username="estudante", password=PASSWORD)
        Conta.objects.create(usuario=estudante, nome="Estudante", tipo=Conta.TIPO_ALUNO)
        Aluno.objects.create(nome="Estudante", idade=8, criado_por=self.pai, usuario=estudante)
        self.client.force_login(estudante)

        self.assertEqual(self.client.get(reverse("aluno_novo")).status_code, 403)
