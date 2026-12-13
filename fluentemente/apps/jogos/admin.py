from django.contrib import admin

from .models import Jogo


@admin.register(Jogo)
class JogoAdmin(admin.ModelAdmin):
    list_display = ("nome", "aluno", "pontuacao", "data")
    list_filter = ("categoria", "atividade")
    search_fields = ("nome", "aluno__nome")
