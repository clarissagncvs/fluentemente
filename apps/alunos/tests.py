from django.core.exceptions import ValidationError
from django.test import TestCase

from .models import Aluno


class AlunoModelTests(TestCase):
    def test_idade_fora_da_faixa_gera_erro(self):
        aluno = Aluno(nome="Maria", idade=25)

        with self.assertRaises(ValidationError):
            aluno.full_clean()

    def test_idade_valida_passa(self):
        aluno = Aluno(nome="João", idade=8)

        aluno.full_clean()

        self.assertEqual(aluno.esta_em_idade_escolar(), True)
