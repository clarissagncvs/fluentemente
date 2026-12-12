from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_alunos, name="alunos_lista"),
    path("novo/", views.novo_aluno, name="aluno_novo"),
    path("minha-area/", views.minha_area, name="minha_area"),
    path("<int:pk>/", views.detalhe_aluno, name="aluno_detalhe"),
    path("<int:pk>/editar/", views.editar_aluno, name="aluno_editar"),
    path("<int:pk>/excluir/", views.excluir_aluno, name="aluno_excluir"),
    path("<int:pk>/acesso/", views.criar_acesso, name="aluno_acesso"),
    path("<int:pk>/arquivar/", views.alternar_ativo, name="aluno_arquivar"),
]
