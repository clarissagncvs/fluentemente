"""Rotas principais do FluenteMente.

  /                      login (abre direto na tela de entrada)
  /inicio/               página inicial
  /sair/                 logout (POST)
  /alunos/ ...           cada app tem as suas próprias rotas (apps/<app>/urls.py)
  /<atividade>/          páginas de atividade (ex.: /fluencia/, /tabuada/) — fica por último
"""

from django.contrib import admin
from django.contrib.auth import views as auth_views
from django.urls import include, path

from apps.contas.forms import LoginForm
from apps.jogos.views import atividade

from .views import index

handler403 = "setup.views.erro_403"
handler404 = "setup.views.erro_404"

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "",
        auth_views.LoginView.as_view(
            template_name="login.html",
            authentication_form=LoginForm,
            redirect_authenticated_user=True,
        ),
        name="login",
    ),
    path("sair/", auth_views.LogoutView.as_view(), name="logout"),
    path("inicio/", index, name="index"),
    path("alunos/", include("apps.alunos.urls")),
    path("avaliacoes/", include("apps.avaliacoes.urls")),
    path("contas/", include("apps.contas.urls")),
    path("jogos/", include("apps.jogos.urls")),
    path("organizacoes/", include("apps.organizacoes.urls")),
    path("relatorios/", include("apps.relatorios.urls")),
    # Páginas de atividade (templates/pages/<nome>.html). Precisa ficar por último.
    path("<slug:template_name>/", atividade, name="page"),
]
