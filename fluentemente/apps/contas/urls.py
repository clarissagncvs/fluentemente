from django.contrib.auth import views as auth_views
from django.urls import path, reverse_lazy

from . import views

urlpatterns = [
    path("", views.lista_contas, name="contas_lista"),
    path("<int:pk>/", views.detalhe_conta, name="conta_detalhe"),
    path("cadastro/", views.cadastro, name="cadastro"),
    path("painel/", views.painel, name="painel"),
    path("configuracoes/", views.configuracoes, name="configuracoes"),
    path(
        "senha/alterar/",
        auth_views.PasswordChangeView.as_view(
            template_name="contas/senha_alterar.html",
            success_url=reverse_lazy("configuracoes"),
        ),
        name="password_change",
    ),
    # Recuperação de senha por e-mail (em desenvolvimento o e-mail aparece no terminal)
    path(
        "senha/recuperar/",
        auth_views.PasswordResetView.as_view(
            template_name="contas/senha_recuperar.html",
            email_template_name="contas/email_recuperar_senha.txt",
            subject_template_name="contas/email_recuperar_senha_assunto.txt",
        ),
        name="password_reset",
    ),
    path(
        "senha/recuperar/enviado/",
        auth_views.PasswordResetDoneView.as_view(template_name="contas/senha_enviada.html"),
        name="password_reset_done",
    ),
    path(
        "senha/redefinir/<uidb64>/<token>/",
        auth_views.PasswordResetConfirmView.as_view(template_name="contas/senha_redefinir.html"),
        name="password_reset_confirm",
    ),
    path(
        "senha/redefinida/",
        auth_views.PasswordResetCompleteView.as_view(template_name="contas/senha_redefinida.html"),
        name="password_reset_complete",
    ),
]
