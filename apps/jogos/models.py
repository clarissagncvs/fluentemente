from django.db import models

from apps.alunos.models import Aluno


class Jogo(models.Model):
    aluno = models.ForeignKey(Aluno, related_name="jogos", on_delete=models.CASCADE)
    nome = models.CharField(max_length=100)
    resultado = models.CharField(max_length=150, blank=True)
    data = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nome} - {self.aluno}"
