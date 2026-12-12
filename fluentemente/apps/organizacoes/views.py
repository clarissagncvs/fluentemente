from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render

from apps.alunos.models import Aluno
from apps.contas.permissoes import admin_required, conta_ou_none, papel_requerido
from apps.contas.models import Conta

from .forms import OrganizacaoForm
from .models import Organizacao

# Administradores veem todas; profissionais veem só a organização a que pertencem.
organizacoes_required = papel_requerido(*Conta.TIPOS_PROFISSIONAIS)


def _visiveis(user):
    if user.is_superuser or getattr(conta_ou_none(user), "tipo", None) == Conta.TIPO_ADMIN:
        return Organizacao.objects.all()
    conta = conta_ou_none(user)
    if conta is None or conta.organizacao_id is None:
        return Organizacao.objects.none()
    return Organizacao.objects.filter(pk=conta.organizacao_id)


@organizacoes_required
def lista_organizacoes(request):
    organizacoes = _visiveis(request.user).order_by("nome")
    return render(request, "organizacoes/lista.html", {"organizacoes": organizacoes})


@organizacoes_required
def detalhe_organizacao(request, pk):
    organizacao = get_object_or_404(_visiveis(request.user), pk=pk)
    membros = organizacao.contas.order_by("nome")
    alunos = Aluno.objects.filter(organizacao=organizacao).order_by("nome")
    return render(
        request,
        "organizacoes/detalhe.html",
        {"organizacao": organizacao, "membros": membros, "alunos": alunos},
    )


@admin_required
def nova_organizacao(request):
    form = OrganizacaoForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        organizacao = form.save()
        messages.success(request, "Organização cadastrada.")
        return redirect("organizacao_detalhe", pk=organizacao.pk)
    return render(
        request,
        "form_pagina.html",
        {"titulo": "Nova organização", "form": form, "voltar_url": "organizacoes_lista", "botao": "Cadastrar"},
    )


@admin_required
def editar_organizacao(request, pk):
    organizacao = get_object_or_404(Organizacao, pk=pk)
    form = OrganizacaoForm(request.POST or None, instance=organizacao)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Organização atualizada.")
        return redirect("organizacao_detalhe", pk=organizacao.pk)
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": f"Editar {organizacao.nome}",
            "form": form,
            "voltar_url": "organizacoes_lista",
            "botao": "Salvar alterações",
        },
    )
