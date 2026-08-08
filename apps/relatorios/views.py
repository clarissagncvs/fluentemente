from django.shortcuts import get_object_or_404, render

from .models import Relatorio


def lista_relatorios(request):
    relatorios = Relatorio.objects.select_related("aluno").all().order_by("-criado_em")
    return render(
        request,
        "index.html",
        {
            "section_title": "Relatórios",
            "message": f"{relatorios.count()} relatório(s) disponível(is).",
        },
    )


def detalhe_relatorio(request, pk):
    relatorio = get_object_or_404(Relatorio, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Relatório: {relatorio.titulo}",
            "message": f"Aluno: {relatorio.aluno.nome} · {relatorio.conteudo or 'Sem conteúdo'}",
        },
    )
