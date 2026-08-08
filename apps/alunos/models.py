from django.core.exceptions import ValidationError
from django.db import models


class Aluno(models.Model):
    nome = models.CharField(max_length=150)
    idade = models.PositiveIntegerField(null=True, blank=True)
    serie = models.CharField(max_length=50, blank=True)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        if self.idade is not None and not 5 <= self.idade <= 12:
            raise ValidationError({"idade": "A idade deve estar entre 5 e 12 anos para esse contexto escolar."})

    def esta_em_idade_escolar(self):
        return self.idade is not None and 5 <= self.idade <= 12

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
