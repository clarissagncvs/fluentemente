from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_alunos, name="alunos_lista"),
    path("novo/", views.novo_aluno, name="aluno_novo"),
    path("<int:pk>/", views.detalhe_aluno, name="aluno_detalhe"),
]
