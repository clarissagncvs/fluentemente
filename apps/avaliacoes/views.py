from django.shortcuts import get_object_or_404, render

from .models import Avaliacao


def lista_avaliacoes(request):
    avaliacoes = Avaliacao.objects.select_related("aluno").all().order_by("-criado_em")
    return render(request, "avaliacoes/lista.html", {"avaliacoes": avaliacoes})


def detalhe_avaliacao(request, pk):
    avaliacao = get_object_or_404(Avaliacao, pk=pk)
    return render(request, "avaliacoes/detalhe.html", {"avaliacao": avaliacao})
