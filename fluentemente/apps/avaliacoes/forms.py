from django import forms

from apps.alunos.models import Aluno

from .models import Avaliacao


class AvaliacaoForm(forms.ModelForm):
    class Meta:
        model = Avaliacao
        fields = ["aluno", "nome", "tipo", "aplicada_em", "nota", "observacoes"]
        labels = {
            "aluno": "Aluno",
            "nome": "Nome da avaliação",
            "tipo": "Área",
            "aplicada_em": "Data de aplicação",
            "nota": "Nota (0 a 10)",
            "observacoes": "Observações",
        }
        widgets = {
            "aplicada_em": forms.DateInput(attrs={"type": "date"}, format="%Y-%m-%d"),
            "nota": forms.NumberInput(attrs={"step": "0.1", "min": "0", "max": "10"}),
            "observacoes": forms.Textarea(attrs={"rows": 4}),
        }

    def __init__(self, *args, user, **kwargs):
        super().__init__(*args, **kwargs)
        # só dá para avaliar alunos que a pessoa pode ver
        self.fields["aluno"].queryset = Aluno.objects.visiveis_para(user).order_by("nome")
