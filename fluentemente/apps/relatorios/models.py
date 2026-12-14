from django.conf import settings
from django.db import models

from apps.alunos.models import Aluno


class Relatorio(models.Model):
    TIPO_MANUAL = "manual"
    TIPO_AUTOMATICO = "automatico"
    TIPOS = [(TIPO_MANUAL, "Escrito pelo profissional"), (TIPO_AUTOMATICO, "Resumo automático")]

    aluno = models.ForeignKey(Aluno, related_name="relatorios", on_delete=models.CASCADE)
    titulo = models.CharField(max_length=150)
    conteudo = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    tipo = models.CharField(max_length=20, choices=TIPOS, default=TIPO_MANUAL)
    autor = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name="relatorios_escritos"
    )

    def __str__(self):
        return self.titulo

    def resumo(self):
        return self.conteudo[:80] + ("..." if len(self.conteudo) > 80 else "")
