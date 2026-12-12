from django.shortcuts import get_object_or_404, render

from apps.contas.permissoes import alunos_visiveis_para, conta_required

from .models import Jogo


@conta_required
def lista_jogos(request):
    jogos = (
        Jogo.objects.select_related("aluno")
        .filter(aluno__in=alunos_visiveis_para(request.user))
        .order_by("-data")
    )
    return render(
        request,
        "index.html",
        {
            "section_title": "Jogos",
            "message": f"{jogos.count()} jogo(s) registrado(s).",
        },
    )


@conta_required
def detalhe_jogo(request, pk):
    jogo = get_object_or_404(
        Jogo.objects.filter(aluno__in=alunos_visiveis_para(request.user)),
        pk=pk,
    )
    return render(
        request,
        "index.html",
        {
            "section_title": f"Jogo: {jogo.nome}",
            "message": f"Aluno: {jogo.aluno.nome} · Resultado: {jogo.resultado or 'sem resultado'}",
        },
    )
