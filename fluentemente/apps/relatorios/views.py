from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.views.decorators.http import require_POST

from apps.alunos.models import Aluno
from apps.contas.permissoes import adulto_required, profissional_required

from .forms import RelatorioForm
from .models import Relatorio
from .services import gerar_texto


def _visiveis(user):
    return Relatorio.objects.filter(aluno__in=Aluno.objects.visiveis_para(user)).select_related("aluno", "autor")


@adulto_required
def lista_relatorios(request):
    relatorios = _visiveis(request.user).order_by("-criado_em")
    aluno_id = request.GET.get("aluno", "")
    if aluno_id.isdigit():
        relatorios = relatorios.filter(aluno_id=int(aluno_id))
    return render(
        request,
        "relatorios/lista.html",
        {
            "relatorios": relatorios[:300],
            "alunos": Aluno.objects.visiveis_para(request.user).order_by("nome"),
            "aluno_id": aluno_id,
        },
    )


@adulto_required
def detalhe_relatorio(request, pk):
    relatorio = get_object_or_404(_visiveis(request.user), pk=pk)
    return render(request, "relatorios/detalhe.html", {"relatorio": relatorio})


@profissional_required
def novo_relatorio(request):
    inicial = {}
    if request.GET.get("aluno", "").isdigit():
        inicial["aluno"] = int(request.GET["aluno"])
    form = RelatorioForm(request.POST or None, user=request.user, initial=inicial)
    if request.method == "POST" and form.is_valid():
        relatorio = form.save(commit=False)
        relatorio.autor = request.user
        relatorio.save()
        messages.success(request, "Relatório salvo.")
        return redirect("relatorio_detalhe", pk=relatorio.pk)
    return render(
        request,
        "form_pagina.html",
        {"titulo": "Novo relatório", "form": form, "voltar_url": "relatorios_lista", "botao": "Salvar relatório"},
    )


@require_POST
@profissional_required
def gerar_relatorio(request, aluno_pk):
    """Cria um relatório com o resumo automático do aluno (depois o profissional pode editar)."""
    aluno = get_object_or_404(Aluno.objects.visiveis_para(request.user), pk=aluno_pk)
    relatorio = Relatorio.objects.create(
        aluno=aluno,
        titulo=f"Acompanhamento de {aluno.nome} — {timezone.localdate():%d/%m/%Y}",
        conteudo=gerar_texto(aluno),
        tipo=Relatorio.TIPO_AUTOMATICO,
        autor=request.user,
    )
    messages.success(request, "Resumo gerado. Complete com as suas observações.")
    return redirect("relatorio_editar", pk=relatorio.pk)


@profissional_required
def editar_relatorio(request, pk):
    relatorio = get_object_or_404(_visiveis(request.user), pk=pk)
    form = RelatorioForm(request.POST or None, instance=relatorio, user=request.user)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Relatório atualizado.")
        return redirect("relatorio_detalhe", pk=relatorio.pk)
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": "Editar relatório",
            "form": form,
            "voltar_url": "relatorios_lista",
            "botao": "Salvar alterações",
        },
    )


@profissional_required
def excluir_relatorio(request, pk):
    relatorio = get_object_or_404(_visiveis(request.user), pk=pk)
    if request.method == "POST":
        relatorio.delete()
        messages.success(request, "Relatório removido.")
        return redirect("relatorios_lista")
    return render(
        request,
        "confirmar_exclusao.html",
        {"objeto": relatorio.titulo, "voltar": {"url_name": "relatorio_detalhe", "pk": relatorio.pk}},
    )
