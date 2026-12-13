from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_organizacoes, name="organizacoes_lista"),
    path("nova/", views.nova_organizacao, name="organizacao_nova"),
    path("<int:pk>/", views.detalhe_organizacao, name="organizacao_detalhe"),
    path("<int:pk>/editar/", views.editar_organizacao, name="organizacao_editar"),
]
