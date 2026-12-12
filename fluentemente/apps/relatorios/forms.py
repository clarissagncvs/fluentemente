from django import forms

from apps.alunos.models import Aluno

from .models import Relatorio


class RelatorioForm(forms.ModelForm):
    class Meta:
        model = Relatorio
        fields = ["aluno", "titulo", "conteudo"]
        labels = {"aluno": "Aluno", "titulo": "Título", "conteudo": "Conteúdo do relatório"}
        widgets = {"conteudo": forms.Textarea(attrs={"rows": 14})}

    def __init__(self, *args, user, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["aluno"].queryset = Aluno.objects.visiveis_para(user).order_by("nome")
        self.fields["aluno"].empty_label = "Selecione o aluno"
