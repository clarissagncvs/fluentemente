from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction

from apps.organizacoes.models import Organizacao

from .models import Conta

User = get_user_model()


class LoginForm(AuthenticationForm):
    """Login do Django + bloqueio de contas desativadas pelo administrador."""

    def confirm_login_allowed(self, user):
        super().confirm_login_allowed(user)
        conta = getattr(user, "conta", None)
        if conta is not None and not conta.ativo:
            raise ValidationError("Esta conta está desativada. Fale com a coordenação.", code="inactive")


class CadastroForm(forms.Form):
    """Cadastro público de estudantes, responsáveis e profissionais; administrador é restrito."""

    nome = forms.CharField(label="Nome completo", max_length=150)
    email = forms.EmailField(label="E-mail")
    username = forms.CharField(label="Usuário", max_length=150, help_text="Será usado para entrar. Sem espaços.")
    tipo = forms.ChoiceField(
        label="Perfil de acesso",
        choices=[
            ("", "Selecione seu perfil"),
            *((valor, rotulo) for valor, rotulo in Conta.TIPOS if valor in Conta.TIPOS_CADASTRO),
        ],
        help_text="Escolha: estudante, responsável, professor(a), psicopedagogo(a) ou diretor(a).",
    )
    senha1 = forms.CharField(label="Senha", widget=forms.PasswordInput)
    senha2 = forms.CharField(label="Repita a senha", widget=forms.PasswordInput)

    def clean_username(self):
        username = self.cleaned_data["username"].strip()
        if " " in username:
            raise ValidationError("O usuário não pode ter espaços.")
        if User.objects.filter(username__iexact=username).exists():
            raise ValidationError("Este usuário já está em uso.")
        return username

    def clean_email(self):
        email = self.cleaned_data["email"].strip().lower()
        if User.objects.filter(email__iexact=email).exists() or Conta.objects.filter(email__iexact=email).exists():
            raise ValidationError("Já existe uma conta com este e-mail.")
        return email

    def clean(self):
        dados = super().clean()
        senha1, senha2 = dados.get("senha1"), dados.get("senha2")
        if senha1 and senha2:
            if senha1 != senha2:
                self.add_error("senha2", "As senhas não são iguais.")
            else:
                provisorio = User(username=dados.get("username", ""), email=dados.get("email", ""))
                try:
                    validate_password(senha1, user=provisorio)
                except ValidationError as erro:
                    self.add_error("senha1", erro)
        return dados

    @transaction.atomic
    def save(self):
        dados = self.cleaned_data
        primeiro, _, resto = dados["nome"].strip().partition(" ")
        user = User.objects.create_user(
            username=dados["username"],
            email=dados["email"],
            password=dados["senha1"],
            first_name=primeiro,
            last_name=resto,
        )
        Conta.objects.create(usuario=user, nome=dados["nome"].strip(), email=dados["email"], tipo=dados["tipo"])
        return user


class PerfilForm(forms.Form):
    """Dados que a própria pessoa pode alterar em Configurações."""

    nome = forms.CharField(label="Nome", max_length=150)
    email = forms.EmailField(label="E-mail")

    def __init__(self, *args, conta, **kwargs):
        super().__init__(*args, **kwargs)
        self.conta = conta

    def clean_email(self):
        email = self.cleaned_data["email"].strip().lower()
        outras = Conta.objects.filter(email__iexact=email).exclude(pk=self.conta.pk)
        usuarios = User.objects.filter(email__iexact=email).exclude(pk=self.conta.usuario_id)
        if outras.exists() or usuarios.exists():
            raise ValidationError("Este e-mail já está em uso por outra conta.")
        return email

    @transaction.atomic
    def save(self):
        self.conta.nome = self.cleaned_data["nome"].strip()
        self.conta.email = self.cleaned_data["email"]
        self.conta.save()
        user = self.conta.usuario
        if user is not None:
            primeiro, _, resto = self.conta.nome.partition(" ")
            user.first_name, user.last_name, user.email = primeiro, resto, self.conta.email
            user.save(update_fields=["first_name", "last_name", "email"])
        return self.conta


class ContaAdminForm(forms.ModelForm):
    """Usada só por administradores: define papel, organização e se a conta está ativa."""

    organizacao = forms.ModelChoiceField(
        queryset=Organizacao.objects.all().order_by("nome"), required=False, label="Organização"
    )

    class Meta:
        model = Conta
        fields = ["nome", "tipo", "organizacao", "ativo"]
        labels = {"nome": "Nome", "tipo": "Tipo de conta", "ativo": "Conta ativa"}
