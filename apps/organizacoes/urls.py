from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_organizacoes, name="organizacoes_lista"),
    path("<int:pk>/", views.detalhe_organizacao, name="organizacao_detalhe"),
]
