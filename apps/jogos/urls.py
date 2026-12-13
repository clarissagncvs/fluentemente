from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_jogos, name="jogos_lista"),
    path("<int:pk>/", views.detalhe_jogo, name="jogo_detalhe"),
]
