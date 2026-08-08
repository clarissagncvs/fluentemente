from django.core.exceptions import ValidationError
from django.db import models


class Conta(models.Model):
    nome = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    tipo = models.CharField(max_length=50, default="usuario")
    ativo = models.BooleanField(default=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        tipos_permitidos = {"usuario", "admin", "psicopedagogo"}
        if self.tipo not in tipos_permitidos:
            raise ValidationError({"tipo": "Tipo de conta inválido."})

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
