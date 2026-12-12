from django.contrib import admin

from .models import Conta


@admin.register(Conta)
class ContaAdmin(admin.ModelAdmin):
    list_display = ("nome", "email", "tipo", "organizacao", "ativo", "criado_em")
    list_filter = ("tipo", "ativo", "organizacao")
    search_fields = ("nome", "email")
