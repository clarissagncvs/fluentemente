from django.contrib import admin

from .models import Aluno


@admin.register(Aluno)
class AlunoAdmin(admin.ModelAdmin):
    list_display = ("nome", "idade", "serie", "criado_por", "usuario")
    search_fields = ("nome", "usuario__username", "criado_por__username")
    fields = ("nome", "idade", "serie", "observacoes", "criado_por", "usuario", "criado_em")
    readonly_fields = ("criado_em",)
