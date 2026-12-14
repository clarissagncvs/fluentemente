from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_avaliacoes, name="avaliacoes_lista"),
    path("nova/", views.nova_avaliacao, name="avaliacao_nova"),
    path("<int:pk>/", views.detalhe_avaliacao, name="avaliacao_detalhe"),
    path("<int:pk>/editar/", views.editar_avaliacao, name="avaliacao_editar"),
    path("<int:pk>/excluir/", views.excluir_avaliacao, name="avaliacao_excluir"),
]
