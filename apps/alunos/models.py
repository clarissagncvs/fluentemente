from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models


class Aluno(models.Model):
    nome = models.CharField(max_length=150)
    idade = models.PositiveIntegerField(null=True, blank=True)
    serie = models.CharField(max_length=50, blank=True)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)
    criado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="alunos_criados",
    )
    usuario = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="aluno",
    )

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        if self.idade is not None and not 5 <= self.idade <= 12:
            raise ValidationError({"idade": "A idade deve estar entre 5 e 12 anos para esse contexto escolar."})
        if self.usuario_id:
            from apps.contas.models import Conta

            try:
                conta = self.usuario.conta
            except Conta.DoesNotExist as exc:
                raise ValidationError({"usuario": "A conta vinculada precisa ter um perfil de aluno."}) from exc
            if conta.tipo != Conta.TIPO_ALUNO:
                raise ValidationError({"usuario": "Só é possível vincular uma conta com perfil de aluno."})

    def esta_em_idade_escolar(self):
        return self.idade is not None and 5 <= self.idade <= 12

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
