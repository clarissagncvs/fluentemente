from django.db import models

from apps.alunos.models import Aluno


class Relatorio(models.Model):
    aluno = models.ForeignKey(Aluno, related_name="relatorios", on_delete=models.CASCADE)
    titulo = models.CharField(max_length=150)
    conteudo = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo

    def resumo(self):
        return self.conteudo[:80] + ("..." if len(self.conteudo) > 80 else "")
