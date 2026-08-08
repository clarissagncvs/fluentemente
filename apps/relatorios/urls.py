from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_relatorios, name="relatorios_lista"),
    path("<int:pk>/", views.detalhe_relatorio, name="relatorio_detalhe"),
]
