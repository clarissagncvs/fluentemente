from django import forms

from .models import Organizacao


class OrganizacaoForm(forms.ModelForm):
    class Meta:
        model = Organizacao
        fields = ["nome", "cidade", "descricao"]
        widgets = {"descricao": forms.Textarea(attrs={"rows": 4})}
