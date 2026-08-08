from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_avaliacoes, name="avaliacoes_lista"),
    path("<int:pk>/", views.detalhe_avaliacao, name="avaliacao_detalhe"),
]
