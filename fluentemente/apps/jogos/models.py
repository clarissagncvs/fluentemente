from django.conf import settings
from django.db import models

from apps.alunos.models import Aluno


class Jogo(models.Model):
    """Uma partida/atividade realizada por um aluno e o resultado dela."""

    aluno = models.ForeignKey(Aluno, related_name="jogos", on_delete=models.CASCADE)
    nome = models.CharField(max_length=100)
    resultado = models.CharField(max_length=150, blank=True)
    data = models.DateTimeField(auto_now_add=True)

    # Detalhes guardados automaticamente pelas atividades (todos opcionais)
    atividade = models.CharField(max_length=50, blank=True, help_text="Identificador em jogos/catalogo.py")
    categoria = models.CharField(max_length=30, blank=True)
    acertos = models.PositiveSmallIntegerField(null=True, blank=True)
    total = models.PositiveSmallIntegerField(null=True, blank=True)
    pontuacao = models.DecimalField(
        max_digits=5, decimal_places=2, null=True, blank=True, help_text="Em %, de 0 a 100"
    )
    registrado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name="jogos_registrados"
    )

    def __str__(self):
        return f"{self.nome} - {self.aluno}"
