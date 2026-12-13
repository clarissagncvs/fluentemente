from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth import views as auth_views
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse

from .forms import CadastroForm, LoginForm
from .models import Conta
from .permissoes import (
    conta_do_usuario,
    conta_required,
    contas_visiveis_para,
    eh_admin,
)


class LoginView(auth_views.LoginView):
    template_name = "contas/login.html"
    authentication_form = LoginForm

    def get_success_url(self):
        conta = conta_do_usuario(self.request.user)
        if not eh_admin(self.request.user) and (
            conta is None
            or not conta.ativo
            or (conta.tipo == Conta.TIPO_ALUNO and not hasattr(self.request.user, "aluno"))
        ):
            return reverse("perfil_pendente")
        return super().get_success_url()


def cadastro(request):
    if request.user.is_authenticated:
        return redirect("index")
    form = CadastroForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        usuario = form.save()
        login(request, usuario)
        if form.cleaned_data["tipo"] == Conta.TIPO_ALUNO:
            messages.info(request, "Peça a um responsável ou administrador para vincular seu cadastro de aluno.")
            return redirect("perfil_pendente")
        messages.success(request, "Sua conta foi criada.")
        return redirect("index")
    return render(request, "contas/cadastro.html", {"form": form})


@login_required
def perfil_pendente(request):
    conta = conta_do_usuario(request.user)
    if eh_admin(request.user):
        return redirect("index")
    if conta is not None and conta.ativo:
        if conta.tipo != Conta.TIPO_ALUNO or hasattr(request.user, "aluno"):
            return redirect("index")
    return render(request, "contas/perfil_pendente.html", {"conta": conta}, status=403)


@conta_required
def lista_contas(request):
    contas = contas_visiveis_para(request.user).order_by("nome")
    return render(
        request,
        "index.html",
        {
            "section_title": "Contas",
            "message": f"{contas.count()} conta(s) disponível(is).",
        },
    )


@conta_required
def detalhe_conta(request, pk):
    conta = get_object_or_404(contas_visiveis_para(request.user), pk=pk)
    return render(
        request,
        "index.html",
        {
            "section_title": f"Conta: {conta.nome}",
            "message": f"Email: {conta.email or 'não informado'} · Tipo: {conta.get_tipo_display()}",
        },
    )
