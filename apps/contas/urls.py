from django.urls import path

from . import views

urlpatterns = [
    path("", views.lista_contas, name="contas_lista"),
    path("<int:pk>/", views.detalhe_conta, name="conta_detalhe"),
]
