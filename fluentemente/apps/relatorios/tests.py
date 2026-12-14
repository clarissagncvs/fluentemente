from django.test import TestCase
from django.urls import reverse

from apps.alunos.models import Aluno
from apps.avaliacoes.models import Avaliacao
from apps.contas.models import Conta
from apps.contas.tests import criar_usuario

from .models import Relatorio
from .services import gerar_texto


class RelatorioTests(TestCase):
    def setUp(self):
        self.prof = criar_usuario("prof", Conta.TIPO_PROFESSOR)
        self.aluno = Aluno.objects.create(nome="Ana", idade=7, serie="2º ano", criado_por=self.prof)
        Avaliacao.objects.create(aluno=self.aluno, nome="Leitura", nota=8, tipo="leitura")

    def test_texto_automatico_menciona_avaliacao(self):
        texto = gerar_texto(self.aluno)
        self.assertIn("Ana", texto)
        self.assertIn("Leitura", texto)

    def test_gerar_cria_relatorio(self):
        self.client.login(username="prof", password="senha-forte-123")
        resposta = self.client.post(reverse("relatorio_gerar", args=[self.aluno.pk]))
        self.assertEqual(resposta.status_code, 302)
        self.assertEqual(Relatorio.objects.get().tipo, Relatorio.TIPO_AUTOMATICO)
