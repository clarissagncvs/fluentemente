from django.test import TestCase

from apps.contas.models import Conta
from apps.contas.tests import criar_usuario

from .models import Organizacao


class OrganizacaoTests(TestCase):
    def test_profissional_so_ve_a_propria_organizacao(self):
        minha = Organizacao.objects.create(nome="Escola A")
        Organizacao.objects.create(nome="Escola B")
        criar_usuario("prof", Conta.TIPO_PROFESSOR, organizacao=minha)
        self.client.login(username="prof", password="senha-forte-123")
        resposta = self.client.get("/organizacoes/")
        self.assertEqual(list(resposta.context["organizacoes"]), [minha])
