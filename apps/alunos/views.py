from django.shortcuts import get_object_or_404, render

from .models import Aluno


def lista_alunos(request):
    alunos = Aluno.objects.all().order_by("nome")
    return render(
        request,
        "index.html",
        {
            "section_title": "Alunos",
            "message": f"{alunos.count()} aluno(s) cadastrados no sistema.",
        },
    )


def detalhe_aluno(request, pk):
    aluno = get_object_or_404(Aluno, pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Aluno: {aluno.nome}",
            "message": f"Idade: {aluno.idade or 'não informada'} · Série: {aluno.serie or 'não informada'}",
        },
    )
