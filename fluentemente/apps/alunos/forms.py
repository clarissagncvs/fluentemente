from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction

from apps.contas.models import Conta

from .models import Aluno

User = get_user_model()


class AlunoForm(forms.ModelForm):
    serie = forms.ChoiceField(label="Ano escolar", choices=[("", "Selecione...")] + Aluno.SERIES, required=False)

    class Meta:
        model = Aluno
        fields = ["nome", "idade", "serie", "observacoes"]
        labels = {"nome": "Nome do aluno", "idade": "Idade", "observacoes": "Observações"}
        widgets = {"observacoes": forms.Textarea(attrs={"rows": 4})}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # alunos antigos podem ter a série escrita de outro jeito: mantém o valor na lista
        atual = self.instance.serie if self.instance and self.instance.pk else ""
        if atual and atual not in dict(Aluno.SERIES):
            self.fields["serie"].choices = list(self.fields["serie"].choices) + [(atual, atual)]


class AcessoAlunoForm(forms.Form):
    """Cria o login do próprio estudante (usuário + senha) ligado a um aluno."""

    username = forms.CharField(label="Usuário do aluno", max_length=150, help_text="Sem espaços. Ex.: ana.silva")
    senha1 = forms.CharField(label="Senha", widget=forms.PasswordInput)
    senha2 = forms.CharField(label="Repita a senha", widget=forms.PasswordInput)

    def __init__(self, *args, aluno, **kwargs):
        super().__init__(*args, **kwargs)
        self.aluno = aluno

    def clean_username(self):
        username = self.cleaned_data["username"].strip()
        if " " in username:
            raise ValidationError("O usuário não pode ter espaços.")
        if User.objects.filter(username__iexact=username).exists():
            raise ValidationError("Este usuário já está em uso.")
        return username

    def clean(self):
        dados = super().clean()
        senha1, senha2 = dados.get("senha1"), dados.get("senha2")
        if senha1 and senha2:
            if senha1 != senha2:
                self.add_error("senha2", "As senhas não são iguais.")
            else:
                try:
                    validate_password(senha1, user=User(username=dados.get("username", "")))
                except ValidationError as erro:
                    self.add_error("senha1", erro)
        return dados

    @transaction.atomic
    def save(self):
        dados = self.cleaned_data
        user = User.objects.create_user(
            username=dados["username"], password=dados["senha1"], first_name=self.aluno.nome
        )
        # e-mail interno só para cumprir o cadastro único da Conta (estudantes não recebem e-mails)
        Conta.objects.create(
            usuario=user,
            nome=self.aluno.nome,
            email=f"{dados['username'].lower()}.aluno{self.aluno.pk}@sem-email.local",
            tipo=Conta.TIPO_ESTUDANTE,
            organizacao=self.aluno.organizacao,
        )
        Aluno.objects.filter(pk=self.aluno.pk).update(usuario=user)
        return user
