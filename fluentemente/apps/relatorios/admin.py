from django.contrib import admin

from .models import Relatorio


@admin.register(Relatorio)
class RelatorioAdmin(admin.ModelAdmin):
    list_display = ("titulo", "aluno", "tipo", "autor", "criado_em")
    list_filter = ("tipo",)
    search_fields = ("titulo", "aluno__nome")
