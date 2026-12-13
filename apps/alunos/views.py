from django.shortcuts import get_object_or_404, render

from apps.contas.permissoes import adulto_required, alunos_visiveis_para, conta_required

from .models import Aluno
from .forms import AlunoForm


@conta_required
def lista_alunos(request):
    alunos = alunos_visiveis_para(request.user).order_by("nome")
    return render(
        request,
        "index.html",
        {
            "section_title": "Alunos",
            "message": f"{alunos.count()} aluno(s) cadastrados no sistema.",
        },
    )


@conta_required
def detalhe_aluno(request, pk):
    aluno = get_object_or_404(alunos_visiveis_para(request.user), pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Aluno: {aluno.nome}",
            "message": f"Idade: {aluno.idade or 'não informada'} · Série: {aluno.serie or 'não informada'}",
        },
    )


@adulto_required
def novo_aluno(request):
    form = AlunoForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        aluno = form.criar_com_acesso(request.user)
        return render(
            request,
            "index.html",
            {
                "section_title": "Aluno cadastrado",
                "message": f"{aluno.nome} foi cadastrado com acesso próprio.",
            },
        )
    return render(request, "alunos/novo.html", {"form": form})
