from django.contrib.auth import views as auth_views
from django.urls import path

from . import views

urlpatterns = [
    path("login/", views.LoginView.as_view(), name="login"),
    path("cadastro/", views.cadastro, name="cadastro"),
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
    path("perfil-pendente/", views.perfil_pendente, name="perfil_pendente"),
    path("", views.lista_contas, name="contas_lista"),
    path("<int:pk>/", views.detalhe_conta, name="conta_detalhe"),
]
