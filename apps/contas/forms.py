from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Conta

User = get_user_model()


class LoginForm(AuthenticationForm):
    def confirm_login_allowed(self, user):
        super().confirm_login_allowed(user)
        try:
            conta = user.conta
        except Conta.DoesNotExist:
            return
        if not conta.ativo:
            raise ValidationError("Esta conta está desativada.", code="inactive")


class CadastroForm(forms.Form):
    nome = forms.CharField(label="Nome completo", max_length=150)
    username = forms.CharField(label="Usuário", max_length=150)
    email = forms.EmailField(label="E-mail")
    tipo = forms.ChoiceField(
        label="Perfil de acesso",
        choices=[
            ("", "Selecione seu perfil"),
            *((value, label) for value, label in Conta.TIPOS if value in Conta.TIPOS_CADASTRO),
        ],
    )
    senha1 = forms.CharField(label="Senha", widget=forms.PasswordInput)
    senha2 = forms.CharField(label="Repita a senha", widget=forms.PasswordInput)

    def clean_username(self):
        username = self.cleaned_data["username"].strip()
        if not username or User.objects.filter(username__iexact=username).exists():
            raise ValidationError("Este usuário já está em uso.")
        return username

    def clean_email(self):
        email = self.cleaned_data["email"].strip().lower()
        if User.objects.filter(email__iexact=email).exists() or Conta.objects.filter(email__iexact=email).exists():
            raise ValidationError("Já existe uma conta com este e-mail.")
        return email

    def clean(self):
        dados = super().clean()
        senha1 = dados.get("senha1")
        senha2 = dados.get("senha2")
        if senha1 and senha2:
            if senha1 != senha2:
                self.add_error("senha2", "As senhas não são iguais.")
            else:
                usuario = User(username=dados.get("username", ""), email=dados.get("email", ""))
                try:
                    validate_password(senha1, user=usuario)
                except ValidationError as erro:
                    self.add_error("senha1", erro)
        return dados

    @transaction.atomic
    def save(self):
        nome = self.cleaned_data["nome"].strip()
        primeiro, _, sobrenome = nome.partition(" ")
        usuario = User.objects.create_user(
            username=self.cleaned_data["username"],
            email=self.cleaned_data["email"],
            password=self.cleaned_data["senha1"],
            first_name=primeiro,
            last_name=sobrenome,
        )
        Conta.objects.create(
            usuario=usuario,
            nome=nome,
            email=self.cleaned_data["email"],
            tipo=self.cleaned_data["tipo"],
        )
        return usuario
