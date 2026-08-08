from django.shortcuts import get_object_or_404, render

from .models import Jogo


def lista_jogos(request):
    jogos = Jogo.objects.select_related("aluno").all().order_by("-data")
    return render(request, "jogos/lista.html", {"jogos": jogos})


def detalhe_jogo(request, pk):
    jogo = get_object_or_404(Jogo, pk=pk)
    return render(request, "jogos/detalhe.html", {"jogo": jogo})
