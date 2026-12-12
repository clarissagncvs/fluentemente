from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models


class Conta(models.Model):
    """Perfil de uma pessoa na plataforma.

    O login em si é do sistema nativo do Django (User). A Conta guarda o "papel" da pessoa
    (professor, responsável, estudante...) e a organização (escola/clínica) a que pertence.
    O campo `usuario` é opcional para não perder contas criadas antes da autenticação existir.
    """

    TIPO_USUARIO = "usuario"
    TIPO_ESTUDANTE = "estudante"
    TIPO_RESPONSAVEL = "responsavel"
    TIPO_PROFESSOR = "professor"
    TIPO_PSICOPEDAGOGO = "psicopedagogo"
    TIPO_DIRETOR = "diretor"
    TIPO_ADMIN = "admin"

    TIPOS = [
        (TIPO_USUARIO, "Usuário"),
        (TIPO_ESTUDANTE, "Estudante"),
        (TIPO_RESPONSAVEL, "Responsável"),
        (TIPO_PROFESSOR, "Professor(a)"),
        (TIPO_PSICOPEDAGOGO, "Psicopedagogo(a)"),
        (TIPO_DIRETOR, "Diretor(a)"),
        (TIPO_ADMIN, "Administrador(a)"),
    ]
    # Quem pode ver todos os alunos da sua organização, aplicar avaliações e gerar relatórios
    TIPOS_PROFISSIONAIS = (TIPO_PROFESSOR, TIPO_PSICOPEDAGOGO, TIPO_DIRETOR, TIPO_ADMIN)
    # Tipos que uma pessoa pode escolher sozinha ao criar a conta (admin nunca)
    TIPOS_CADASTRO = (
        TIPO_ESTUDANTE,
        TIPO_RESPONSAVEL,
        TIPO_PROFESSOR,
        TIPO_PSICOPEDAGOGO,
        TIPO_DIRETOR,
    )

    usuario = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.CASCADE,
        related_name="conta",
    )
    organizacao = models.ForeignKey(
        "organizacoes.Organizacao",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="contas",
    )
    nome = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    tipo = models.CharField(max_length=50, choices=TIPOS, default=TIPO_USUARIO)
    ativo = models.BooleanField(default=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        if self.tipo not in dict(self.TIPOS):
            raise ValidationError({"tipo": "Tipo de conta inválido."})

    @property
    def eh_profissional(self):
        return self.tipo in self.TIPOS_PROFISSIONAIS

    @property
    def eh_estudante(self):
        return self.tipo == self.TIPO_ESTUDANTE

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
