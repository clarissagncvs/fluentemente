from datetime import date

from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models

from apps.alunos.models import Aluno


class Avaliacao(models.Model):
    TIPOS = [
        ("leitura", "Leitura"),
        ("escrita", "Escrita"),
        ("matematica", "Matemática"),
        ("cognitivo", "Desenvolvimento cognitivo"),
        ("outra", "Outra"),
    ]

    aluno = models.ForeignKey(Aluno, related_name="avaliacoes", on_delete=models.CASCADE)
    nome = models.CharField(max_length=100)
    nota = models.DecimalField(max_digits=4, decimal_places=2, default=0)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    # Novos campos (opcionais) para organizar o acompanhamento
    tipo = models.CharField(max_length=20, choices=TIPOS, default="outra")
    aplicada_em = models.DateField(default=date.today)
    avaliador = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name="avaliacoes_aplicadas"
    )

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

    def nivel(self):
        """Leitura pedagógica da nota (mesmos cortes de 80% e 60% usados nas atividades)."""
        if self.nota >= 8:
            return "Consolidada"
        if self.nota >= 6:
            return "Em desenvolvimento"
        return "Não consolidada"

    def nivel_classe(self):
        return {"Consolidada": "ok", "Em desenvolvimento": "medio"}.get(self.nivel(), "alerta")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
