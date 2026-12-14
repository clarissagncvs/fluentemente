from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction

from apps.contas.models import Conta

from .models import Aluno

User = get_user_model()


class AlunoForm(forms.ModelForm):
    usuario_aluno = forms.CharField(label="Usuário para o aluno", max_length=150)
    email_aluno = forms.EmailField(label="E-mail do aluno (opcional)", required=False)
    senha1 = forms.CharField(label="Senha do aluno", widget=forms.PasswordInput)
    senha2 = forms.CharField(label="Repita a senha do aluno", widget=forms.PasswordInput)

    class Meta:
        model = Aluno
        fields = ["nome", "idade", "serie", "observacoes"]
        labels = {
            "nome": "Nome do aluno",
            "idade": "Idade",
            "serie": "Série",
            "observacoes": "Observações",
        }

    def clean_usuario_aluno(self):
        username = self.cleaned_data["usuario_aluno"].strip()
        if not username or User.objects.filter(username__iexact=username).exists():
            raise ValidationError("Este usuário já está em uso.")
        return username

    def clean_email_aluno(self):
        email = self.cleaned_data["email_aluno"].strip().lower()
        if email and (
            User.objects.filter(email__iexact=email).exists() or Conta.objects.filter(email__iexact=email).exists()
        ):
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
                usuario = User(
                    username=dados.get("usuario_aluno", ""),
                    email=dados.get("email_aluno", ""),
                )
                try:
                    validate_password(senha1, user=usuario)
                except ValidationError as erro:
                    self.add_error("senha1", erro)
        return dados

    @transaction.atomic
    def criar_com_acesso(self, responsavel):
        nome = self.cleaned_data["nome"].strip()
        usuario = User.objects.create_user(
            username=self.cleaned_data["usuario_aluno"],
            email=self.cleaned_data["email_aluno"],
            password=self.cleaned_data["senha1"],
            first_name=nome[:150],
        )
        Conta.objects.create(
            usuario=usuario,
            nome=nome,
            email=self.cleaned_data["email_aluno"] or None,
            tipo=Conta.TIPO_ALUNO,
        )
        aluno = self.save(commit=False)
        aluno.nome = nome
        aluno.criado_por = responsavel
        aluno.usuario = usuario
        aluno.save()
        return aluno
