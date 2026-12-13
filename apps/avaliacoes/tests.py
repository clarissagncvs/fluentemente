from django.core.exceptions import ValidationError
from django.test import TestCase

from apps.alunos.models import Aluno
from .models import Avaliacao


class AvaliacaoModelTests(TestCase):
    def test_nota_fora_da_faixa_gera_erro(self):
        aluno = Aluno.objects.create(nome="Ana", idade=7)
        avaliacao = Avaliacao(aluno=aluno, nome="Leitura", nota=11)

        with self.assertRaises(ValidationError):
            avaliacao.full_clean()

    def test_situacao_por_nota(self):
        aluno = Aluno.objects.create(nome="Pedro", idade=9)
        avaliacao = Avaliacao(aluno=aluno, nome="Escrita", nota=7.5)

        self.assertEqual(avaliacao.situacao(), "aprovado")
