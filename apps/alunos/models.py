from django.db import models


class Aluno(models.Model):
    nome = models.CharField(max_length=150)
    idade = models.PositiveIntegerField(null=True, blank=True)
    serie = models.CharField(max_length=50, blank=True)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome
