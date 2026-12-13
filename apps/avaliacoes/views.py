from django.shortcuts import get_object_or_404, render

from apps.contas.permissoes import alunos_visiveis_para, conta_required

from .models import Avaliacao


@conta_required
def lista_avaliacoes(request):
    avaliacoes = (
        Avaliacao.objects.select_related("aluno")
        .filter(aluno__in=alunos_visiveis_para(request.user))
        .order_by("-criado_em")
    )
    return render(
        request,
        "index.html",
        {
            "section_title": "Avaliações",
            "message": f"{avaliacoes.count()} avaliação(ões) registrada(s).",
        },
    )


@conta_required
def detalhe_avaliacao(request, pk):
    avaliacao = get_object_or_404(
        Avaliacao.objects.filter(aluno__in=alunos_visiveis_para(request.user)),
        pk=pk,
    )
    return render(
        request,
        "index.html",
        {
            "section_title": f"Avaliação: {avaliacao.nome}",
            "message": f"Aluno: {avaliacao.aluno.nome} · Nota: {avaliacao.nota}",
        },
    )
