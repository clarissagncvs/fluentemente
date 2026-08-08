from django.core.exceptions import ValidationError
from django.db import models

from apps.alunos.models import Aluno


class Avaliacao(models.Model):
    aluno = models.ForeignKey(Aluno, related_name="avaliacoes", on_delete=models.CASCADE)
    nome = models.CharField(max_length=100)
    nota = models.DecimalField(max_digits=4, decimal_places=2, default=0)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nome} - {self.aluno}"

    def clean(self):
        super().clean()
        if self.nota is not None and not 0 <= self.nota <= 10:
            raise ValidationError({"nota": "A nota deve estar entre 0 e 10."})

    def situacao(self):
        if self.nota >= 6:
            return "aprovado"
        return "reprovado"

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
