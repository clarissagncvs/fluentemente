from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q


class AlunoQuerySet(models.QuerySet):
    def visiveis_para(self, user):
        """Só os alunos que essa pessoa pode ver (regra central de privacidade).

        - superusuário e administrador: todos;
        - professor/psicopedagogo: os que cadastrou + os da sua organização;
        - responsável (e conta genérica): os que cadastrou ou em que consta como responsável;
        - estudante: apenas ele mesmo.
        """
        if not getattr(user, "is_authenticated", False):
            return self.none()
        if user.is_superuser:
            return self.all()
        conta = getattr(user, "conta", None)
        tipo = conta.tipo if conta is not None else "usuario"
        if tipo == "admin":
            return self.all()
        if tipo == "estudante":
            return self.filter(usuario=user)
        filtro = Q(criado_por=user) | Q(responsaveis=user)
        if tipo in ("professor", "psicopedagogo") and conta.organizacao_id:
            filtro |= Q(organizacao_id=conta.organizacao_id)
        return self.filter(filtro).distinct()


class Aluno(models.Model):
    SERIES = [(f"{n}º ano", f"{n}º ano") for n in range(1, 6)]

    nome = models.CharField(max_length=150)
    idade = models.PositiveIntegerField(null=True, blank=True)
    serie = models.CharField(max_length=50, blank=True)
    observacoes = models.TextField(blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    # Vínculos (todos opcionais, para não quebrar alunos cadastrados antes)
    usuario = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="aluno",
        help_text="Login do próprio estudante (opcional).",
    )
    criado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="alunos_cadastrados",
    )
    responsaveis = models.ManyToManyField(settings.AUTH_USER_MODEL, blank=True, related_name="alunos_responsavel")
    organizacao = models.ForeignKey(
        "organizacoes.Organizacao",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="alunos",
    )
    ativo = models.BooleanField(default=True)

    objects = AlunoQuerySet.as_manager()

    def __str__(self):
        return self.nome

    def clean(self):
        super().clean()
        if self.idade is not None and not 5 <= self.idade <= 12:
            raise ValidationError({"idade": "A idade deve estar entre 5 e 12 anos para esse contexto escolar."})

    def esta_em_idade_escolar(self):
        return self.idade is not None and 5 <= self.idade <= 12

    @property
    def ano_numero(self):
        """1 a 5, lido do texto da série ("3º ano" -> 3); None se não der para saber."""
        for caractere in self.serie:
            if caractere.isdigit():
                return int(caractere)
        return None

    @property
    def inicial(self):
        return (self.nome[:1] or "?").upper()

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)
