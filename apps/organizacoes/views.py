from django.shortcuts import get_object_or_404, render

from apps.contas.permissoes import admin_required

from .models import Organizacao


@admin_required
def lista_organizacoes(request):
    organizacoes = Organizacao.objects.all().order_by("nome")
    return render(
        request,
        "index.html",
        {
            "section_title": "Organizações",
            "message": f"{organizacoes.count()} organização(ões) cadastrada(s).",
        },
    )


@admin_required
def detalhe_organizacao(request, pk):
    organizacao = get_object_or_404(Organizacao, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Organização: {organizacao.nome}",
            "message": f"Cidade: {organizacao.cidade or 'não informada'} · {organizacao.descricao or 'Sem descrição'}",
        },
    )
