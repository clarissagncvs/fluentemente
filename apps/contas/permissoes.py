from functools import wraps

from django.contrib.auth.decorators import login_required
from django.core.exceptions import PermissionDenied
from django.shortcuts import redirect

from apps.alunos.models import Aluno
from .models import Conta


def conta_do_usuario(user):
    try:
        return user.conta
    except Conta.DoesNotExist:
        return None


def eh_admin(user):
    if user.is_superuser:
        return True
    conta = conta_do_usuario(user)
    return bool(user.is_staff and conta and conta.tipo == Conta.TIPO_ADMIN and conta.ativo)


def alunos_visiveis_para(user):
    if not user.is_authenticated:
        return Aluno.objects.none()
    if eh_admin(user):
        return Aluno.objects.all()
    conta = conta_do_usuario(user)
    if conta is None or not conta.ativo:
        return Aluno.objects.none()
    if conta.tipo == Conta.TIPO_ALUNO:
        return Aluno.objects.filter(usuario=user)
    return Aluno.objects.filter(criado_por=user)


def contas_visiveis_para(user):
    if eh_admin(user):
        return Conta.objects.all()
    if not user.is_authenticated:
        return Conta.objects.none()
    return Conta.objects.filter(usuario=user)


def conta_required(view):
    @login_required
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        if eh_admin(request.user):
            return view(request, *args, **kwargs)
        conta = conta_do_usuario(request.user)
        if conta is None or not conta.ativo:
            return redirect("perfil_pendente")
        if conta.tipo == Conta.TIPO_ALUNO:
            try:
                request.user.aluno
            except Aluno.DoesNotExist:
                return redirect("perfil_pendente")
        return view(request, *args, **kwargs)

    return wrapped


def adulto_required(view):
    @conta_required
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        conta = conta_do_usuario(request.user)
        if not eh_admin(request.user) and (conta is None or conta.tipo not in Conta.TIPOS_ADULTOS):
            raise PermissionDenied
        return view(request, *args, **kwargs)

    return wrapped


def admin_required(view):
    @login_required
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        if not eh_admin(request.user):
            raise PermissionDenied
        return view(request, *args, **kwargs)

    return wrapped
