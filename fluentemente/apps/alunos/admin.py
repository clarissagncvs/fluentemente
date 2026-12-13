from django.contrib import admin

from .models import Aluno


@admin.register(Aluno)
class AlunoAdmin(admin.ModelAdmin):
    list_display = ("nome", "idade", "serie", "organizacao", "criado_por", "ativo", "criado_em")
    list_filter = ("serie", "ativo", "organizacao")
    search_fields = ("nome",)
    filter_horizontal = ("responsaveis",)
