from django.shortcuts import get_object_or_404, render

from .models import Organizacao


def lista_organizacoes(request):
    organizacoes = Organizacao.objects.all().order_by("nome")
    return render(request, "organizacoes/lista.html", {"organizacoes": organizacoes})


def detalhe_organizacao(request, pk):
    organizacao = get_object_or_404(Organizacao, pk=pk)
    return render(request, "organizacoes/detalhe.html", {"organizacao": organizacao})
