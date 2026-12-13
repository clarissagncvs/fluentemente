import json

from django.test import TestCase
from django.urls import reverse

from apps.alunos.models import Aluno
from apps.contas.models import Conta
from apps.contas.tests import criar_usuario

from .models import Jogo


class RegistrarResultadoTests(TestCase):
    def setUp(self):
        self.prof = criar_usuario("prof", Conta.TIPO_PROFESSOR)
        self.aluno = Aluno.objects.create(nome="Ana", idade=7, criado_por=self.prof)
        self.client.login(username="prof", password="senha-forte-123")

    def enviar(self, **dados):
        return self.client.post(reverse("jogos_registrar"), json.dumps(dados), content_type="application/json")

    def test_salva_resultado_de_aluno_visivel(self):
        resposta = self.enviar(aluno=self.aluno.pk, atividade="cf", acertos=7, total=10, pontuacao=70, resultado="ok")
        self.assertEqual(resposta.status_code, 200)
        jogo = Jogo.objects.get()
        self.assertEqual((jogo.aluno, jogo.categoria, jogo.acertos), (self.aluno, "cognitivo", 7))

    def test_recusa_aluno_de_outra_pessoa(self):
        outro = Aluno.objects.create(nome="Bia", idade=8, criado_por=criar_usuario("outro", Conta.TIPO_PROFESSOR))
        self.assertEqual(self.enviar(aluno=outro.pk, atividade="cf").status_code, 404)
        self.assertEqual(Jogo.objects.count(), 0)

    def test_recusa_dados_invalidos(self):
        self.assertEqual(self.enviar(aluno="abc", atividade="cf").status_code, 400)
        self.assertEqual(self.enviar(aluno=self.aluno.pk, atividade="inexistente").status_code, 400)

    def test_pontuacao_fora_da_faixa_e_ignorada(self):
        self.enviar(aluno=self.aluno.pk, atividade="cf", pontuacao=500)
        self.assertIsNone(Jogo.objects.get().pontuacao)
