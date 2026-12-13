from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models


class Conta(models.Model):
    TIPO_ALUNO = "aluno"
    TIPO_PROFESSOR = "professor"
    TIPO_PSICOPEDAGOGO = "psicopedagogo"
    TIPO_DIRETOR = "diretor"
    TIPO_PAI = "pai"
    TIPO_ADMIN = "admin"

    TIPOS = [
        (TIPO_ALUNO, "Aluno"),
        (TIPO_PROFESSOR, "Professor"),
        (TIPO_PSICOPEDAGOGO, "Psicopedagogo"),
        (TIPO_DIRETOR, "Diretor"),
        (TIPO_PAI, "Pai ou responsável"),
        (TIPO_ADMIN, "Administrador"),
    ]
    TIPOS_CADASTRO = (
        TIPO_ALUNO,
        TIPO_PROFESSOR,
        TIPO_PSICOPEDAGOGO,
        TIPO_DIRETOR,
        TIPO_PAI,
    )
    TIPOS_ADULTOS = (
        TIPO_PROFESSOR,
        TIPO_PSICOPEDAGOGO,
        TIPO_DIRETOR,
        TIPO_PAI,
    )

    usuario = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.CASCADE,
        related_name="conta",
    )
    nome = models.CharField(max_length=150)
    email = models.EmailField(unique=True, null=True, blank=True)
    tipo = models.CharField(max_length=20, choices=TIPOS, default=TIPO_PAI)
    ativo = models.BooleanField(default=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        if self.tipo not in dict(self.TIPOS):
            raise ValidationError({"tipo": "Tipo de conta inválido."})

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
