"""Papéis e proteção de páginas.

Regras:
  - superusuário do Django = administrador;
  - quem não tem Conta (ex.: criado pelo `createsuperuser`) ganha uma na primeira vez que entra;
  - cada view declara quem pode usá-la com os decoradores abaixo.
"""

from functools import wraps

from django.contrib.auth.decorators import login_required
from django.core.exceptions import PermissionDenied

from .models import Conta

PAPEL_ANONIMO = "anonimo"


def conta_ou_none(user):
    """Conta do usuário sem criar nada (None se ele ainda não tiver uma)."""
    if not getattr(user, "is_authenticated", False):
        return None
    try:
        return user.conta
    except Conta.DoesNotExist:
        return None


def obter_conta(user):
    """Conta do usuário; cria uma básica se ainda não existir."""
    if not getattr(user, "is_authenticated", False):
        return None
    conta = conta_ou_none(user)
    if conta is not None:
        return conta
    email = user.email or f"{user.username}@sem-email.local"
    if Conta.objects.filter(email__iexact=email).exists():
        email = f"{user.username}.{user.pk}@sem-email.local"
    conta = Conta(
        usuario=user,
        nome=user.get_full_name() or user.username,
        email=email,
        tipo=Conta.TIPO_ADMIN if user.is_superuser else Conta.TIPO_USUARIO,
    )
    conta.save()
    return conta


def papel_do_usuario(user, conta=None):
    """Um dos valores de Conta.TIPOS (ou 'anonimo')."""
    if not getattr(user, "is_authenticated", False):
        return PAPEL_ANONIMO
    if user.is_superuser:
        return Conta.TIPO_ADMIN
    conta = conta if conta is not None else conta_ou_none(user)
    return conta.tipo if conta else Conta.TIPO_USUARIO


def eh_profissional(user):
    return papel_do_usuario(user) in Conta.TIPOS_PROFISSIONAIS


def eh_admin(user):
    return papel_do_usuario(user) == Conta.TIPO_ADMIN


def papel_requerido(*papeis):
    """Exige login e que o papel do usuário esteja em `papeis`; senão responde 403."""

    def decorador(view):
        @wraps(view)
        def interna(request, *args, **kwargs):
            obter_conta(request.user)  # garante que a Conta exista
            if papel_do_usuario(request.user) not in papeis:
                raise PermissionDenied
            return view(request, *args, **kwargs)

        return login_required(interna)

    return decorador


profissional_required = papel_requerido(*Conta.TIPOS_PROFISSIONAIS)
admin_required = papel_requerido(Conta.TIPO_ADMIN)
# Todo mundo que está logado, menos o estudante (responsáveis e profissionais)
adulto_required = papel_requerido(
    Conta.TIPO_USUARIO, Conta.TIPO_RESPONSAVEL, *Conta.TIPOS_PROFISSIONAIS
)
