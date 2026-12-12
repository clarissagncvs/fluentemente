"""Views do site (página inicial e páginas de erro)."""

from django.shortcuts import render


def index(request):
    """Página inicial. É pública: quem está logado vê o nome e os atalhos da sua área."""
    return render(request, "index.html")


def erro_403(request, exception=None):
    return render(request, "403.html", status=403)


def erro_404(request, exception=None):
    return render(request, "404.html", status=404)
