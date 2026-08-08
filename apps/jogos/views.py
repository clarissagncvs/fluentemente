from django.shortcuts import get_object_or_404, render

from .models import Jogo


def lista_jogos(request):
    jogos = Jogo.objects.select_related("aluno").all().order_by("-data")
    return render(
        request,
        "index.html",
        {
            "section_title": "Jogos",
            "message": f"{jogos.count()} jogo(s) registrado(s).",
        },
    )


def detalhe_jogo(request, pk):
    jogo = get_object_or_404(Jogo, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Jogo: {jogo.nome}",
            "message": f"Aluno: {jogo.aluno.nome} · Resultado: {jogo.resultado or 'sem resultado'}",
        },
    )
