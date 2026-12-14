from django.shortcuts import get_object_or_404, render

from apps.contas.permissoes import alunos_visiveis_para, conta_required

from .models import Relatorio


@conta_required
def lista_relatorios(request):
    relatorios = (
        Relatorio.objects.select_related("aluno")
        .filter(aluno__in=alunos_visiveis_para(request.user))
        .order_by("-criado_em")
    )
    return render(
        request,
        "index.html",
        {
            "section_title": "Relatórios",
            "message": f"{relatorios.count()} relatório(s) disponível(is).",
        },
    )


@conta_required
def detalhe_relatorio(request, pk):
    relatorio = get_object_or_404(
        Relatorio.objects.filter(aluno__in=alunos_visiveis_para(request.user)),
        pk=pk,
    )
    return render(
        request,
        "index.html",
        {
            "section_title": f"Relatório: {relatorio.titulo}",
            "message": f"Aluno: {relatorio.aluno.nome} · {relatorio.conteudo or 'Sem conteúdo'}",
        },
    )
