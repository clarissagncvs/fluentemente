from django.shortcuts import get_object_or_404, render

from .models import Avaliacao


def lista_avaliacoes(request):
    avaliacoes = Avaliacao.objects.select_related("aluno").all().order_by("-criado_em")
    return render(
        request,
        "index.html",
        {
            "section_title": "Avaliações",
            "message": f"{avaliacoes.count()} avaliação(ões) registrada(s).",
        },
    )


def detalhe_avaliacao(request, pk):
    avaliacao = get_object_or_404(Avaliacao, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Avaliação: {avaliacao.nome}",
            "message": f"Aluno: {avaliacao.aluno.nome} · Nota: {avaliacao.nota}",
        },
    )
