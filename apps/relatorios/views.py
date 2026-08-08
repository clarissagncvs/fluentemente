from django.shortcuts import get_object_or_404, render

from .models import Relatorio


def lista_relatorios(request):
    relatorios = Relatorio.objects.select_related("aluno").all().order_by("-criado_em")
    return render(request, "relatorios/lista.html", {"relatorios": relatorios})


def detalhe_relatorio(request, pk):
    relatorio = get_object_or_404(Relatorio, pk=pk)
    return render(request, "relatorios/detalhe.html", {"relatorio": relatorio})
