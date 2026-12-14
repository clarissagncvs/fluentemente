"""Views do site (página inicial e páginas de erro)."""

from django.contrib.auth.decorators import login_required
from django.shortcuts import render


@login_required
def index(request):
    """Página inicial autenticada da plataforma."""
    # Primeira visita depois do cadastro: o Bitó se apresenta uma única vez.
    boas_vindas_bito = request.session.pop("boas_vindas_bito", False)
    return render(request, "index.html", {"boas_vindas_bito": boas_vindas_bito})


def erro_403(request, exception=None):
    return render(request, "403.html", status=403)


def erro_404(request, exception=None):
    return render(request, "404.html", status=404)
