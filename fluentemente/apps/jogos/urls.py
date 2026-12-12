from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_jogos, name="jogos_lista"),
    path("historico/", views.historico, name="jogos_historico"),
    path("registrar/", views.registrar, name="jogos_registrar"),
    path("<int:pk>/", views.detalhe_jogo, name="jogo_detalhe"),
]
