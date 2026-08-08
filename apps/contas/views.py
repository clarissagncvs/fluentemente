from django.shortcuts import get_object_or_404, render

from .models import Conta


def lista_contas(request):
    contas = Conta.objects.all().order_by("nome")
    return render(
        request,
        "index.html",
        {
            "section_title": "Contas",
            "message": f"{contas.count()} conta(s) cadastrada(s).",
        },
    )


def detalhe_conta(request, pk):
    conta = get_object_or_404(Conta, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Conta: {conta.nome}",
            "message": f"Email: {conta.email} · Tipo: {conta.tipo}",
        },
    )
