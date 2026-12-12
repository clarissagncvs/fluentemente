from django.contrib import messages
from django.db.models import Avg
from django.shortcuts import get_object_or_404, redirect, render

from apps.alunos.models import Aluno
from apps.contas.permissoes import adulto_required, profissional_required

from .forms import AvaliacaoForm
from .models import Avaliacao


def _visiveis(user):
    return Avaliacao.objects.filter(aluno__in=Aluno.objects.visiveis_para(user)).select_related("aluno")


@adulto_required
def lista_avaliacoes(request):
    avaliacoes = _visiveis(request.user).order_by("-aplicada_em", "-criado_em")
    tipo = request.GET.get("tipo", "")
    aluno_id = request.GET.get("aluno", "")
    if tipo:
        avaliacoes = avaliacoes.filter(tipo=tipo)
    if aluno_id.isdigit():
        avaliacoes = avaliacoes.filter(aluno_id=int(aluno_id))
    return render(
        request,
        "avaliacoes/lista.html",
        {
            "avaliacoes": avaliacoes[:300],
            "media": avaliacoes.aggregate(m=Avg("nota"))["m"],
            "tipos": Avaliacao.TIPOS,
            "tipo": tipo,
            "alunos": Aluno.objects.visiveis_para(request.user).order_by("nome"),
            "aluno_id": aluno_id,
        },
    )


@adulto_required
def detalhe_avaliacao(request, pk):
    avaliacao = get_object_or_404(_visiveis(request.user), pk=pk)
    return render(request, "avaliacoes/detalhe.html", {"avaliacao": avaliacao})


@profissional_required
def nova_avaliacao(request):
    inicial = {}
    if request.GET.get("aluno", "").isdigit():
        inicial["aluno"] = int(request.GET["aluno"])
    form = AvaliacaoForm(request.POST or None, user=request.user, initial=inicial)
    if request.method == "POST" and form.is_valid():
        avaliacao = form.save(commit=False)
        avaliacao.avaliador = request.user
        avaliacao.save()
        messages.success(request, "Avaliação registrada.")
        return redirect("avaliacao_detalhe", pk=avaliacao.pk)
    return render(
        request,
        "form_pagina.html",
        {"titulo": "Nova avaliação", "form": form, "voltar_url": "avaliacoes_lista", "botao": "Registrar avaliação"},
    )


@profissional_required
def editar_avaliacao(request, pk):
    avaliacao = get_object_or_404(_visiveis(request.user), pk=pk)
    form = AvaliacaoForm(request.POST or None, instance=avaliacao, user=request.user)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Avaliação atualizada.")
        return redirect("avaliacao_detalhe", pk=avaliacao.pk)
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": f"Editar avaliação — {avaliacao.aluno.nome}",
            "form": form,
            "voltar_url": "avaliacoes_lista",
            "botao": "Salvar alterações",
        },
    )


@profissional_required
def excluir_avaliacao(request, pk):
    avaliacao = get_object_or_404(_visiveis(request.user), pk=pk)
    if request.method == "POST":
        avaliacao.delete()
        messages.success(request, "Avaliação removida.")
        return redirect("avaliacoes_lista")
    return render(
        request,
        "confirmar_exclusao.html",
        {
            "objeto": f"{avaliacao.nome} — {avaliacao.aluno.nome}",
            "voltar": {"url_name": "avaliacao_detalhe", "pk": avaliacao.pk},
        },
    )
