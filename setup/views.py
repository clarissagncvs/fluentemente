from django.shortcuts import render


def index(request):
    return render(request, "index.html")


def page(request, template_name):
    return render(request, f"pages/{template_name}.html")
