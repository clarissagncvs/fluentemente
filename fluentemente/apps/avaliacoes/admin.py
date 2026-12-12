from django.contrib import admin

from .models import Avaliacao


@admin.register(Avaliacao)
class AvaliacaoAdmin(admin.ModelAdmin):
    list_display = ("nome", "aluno", "tipo", "nota", "aplicada_em")
    list_filter = ("tipo",)
    search_fields = ("nome", "aluno__nome")
