from django.shortcuts import get_object_or_404, render

from .models import Conta


def lista_contas(request):
    contas = Conta.objects.all().order_by("nome")
    return render(request, "contas/lista.html", {"contas": contas})


def detalhe_conta(request, pk):
    conta = get_object_or_404(Conta, pk=pk)
    return render(request, "contas/detalhe.html", {"conta": conta})
