from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_relatorios, name="relatorios_lista"),
    path("novo/", views.novo_relatorio, name="relatorio_novo"),
    path("gerar/<int:aluno_pk>/", views.gerar_relatorio, name="relatorio_gerar"),
    path("<int:pk>/", views.detalhe_relatorio, name="relatorio_detalhe"),
    path("<int:pk>/editar/", views.editar_relatorio, name="relatorio_editar"),
    path("<int:pk>/excluir/", views.excluir_relatorio, name="relatorio_excluir"),
]
