from django.shortcuts import get_object_or_404, render

from .models import Aluno


def lista_alunos(request):
    alunos = Aluno.objects.all().order_by("nome")
    return render(request, "alunos/lista.html", {"alunos": alunos})


def detalhe_aluno(request, pk):
    aluno = get_object_or_404(Aluno, pk=pk)
    return render(request, "alunos/detalhe.html", {"aluno": aluno})
