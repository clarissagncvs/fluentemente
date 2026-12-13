from django.contrib import admin

from .models import Conta


@admin.register(Conta)
class ContaAdmin(admin.ModelAdmin):
    list_display = ("nome", "email", "tipo", "ativo", "usuario")
    list_filter = ("tipo", "ativo")
    search_fields = ("nome", "email", "usuario__username")
    fields = ("usuario", "nome", "email", "tipo", "ativo", "criado_em")
    readonly_fields = ("criado_em",)
