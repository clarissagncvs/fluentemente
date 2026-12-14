from datetime import timedelta

from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.db.models import Avg, Count
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone

from apps.alunos.models import Aluno
from apps.avaliacoes.models import Avaliacao
from apps.jogos.models import Jogo
from apps.relatorios.models import Relatorio

from .forms import CadastroForm, ContaAdminForm, PerfilForm
from .models import Conta
from .permissoes import admin_required, obter_conta, papel_do_usuario


def cadastro(request):
    """Criar conta (estudante, responsável, professor ou psicopedagogo)."""
    if request.user.is_authenticated:
        return redirect("index")
    form = CadastroForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        login(request, user)
        messages.success(request, "Conta criada! Bem-vindo(a) ao FluenteMente.")
        # O Bitó se apresenta na primeira página depois do cadastro.
        request.session["boas_vindas_bito"] = True
        return redirect("index")
    return render(request, "contas/cadastro.html", {"form": form})


@login_required
def painel(request):
    """Resumo da área da pessoa. Estudantes vão direto para a própria área."""
    conta = obter_conta(request.user)
    papel = papel_do_usuario(request.user, conta)
    if papel == Conta.TIPO_ESTUDANTE:
        return redirect("minha_area")

    alunos = Aluno.objects.visiveis_para(request.user)
    jogos = Jogo.objects.filter(aluno__in=alunos)
    semana = timezone.now() - timedelta(days=7)
    contexto = {
        "total_alunos": alunos.count(),
        "total_avaliacoes": Avaliacao.objects.filter(aluno__in=alunos).count(),
        "atividades_semana": jogos.filter(data__gte=semana).count(),
        "total_relatorios": Relatorio.objects.filter(aluno__in=alunos).count(),
        "alunos_recentes": alunos.order_by("-criado_em")[:5],
        "jogos_recentes": jogos.select_related("aluno").order_by("-data")[:6],
        "avaliacoes_recentes": Avaliacao.objects.filter(aluno__in=alunos)
        .select_related("aluno")
        .order_by("-criado_em")[:5],
        "media_geral": jogos.aggregate(m=Avg("pontuacao"))["m"],
    }
    return render(request, "contas/painel.html", contexto)


@login_required
def configuracoes(request):
    """Perfil, senha e preferências de acessibilidade (estas ficam no navegador)."""
    conta = obter_conta(request.user)
    form = PerfilForm(
        request.POST or None,
        conta=conta,
        initial={"nome": conta.nome, "email": conta.email},
    )
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Dados atualizados.")
        return redirect("configuracoes")
    return render(request, "contas/configuracoes.html", {"form": form, "conta": conta})


@admin_required
def lista_contas(request):
    contas = Conta.objects.select_related("organizacao").order_by("nome")
    tipo = request.GET.get("tipo", "")
    if tipo:
        contas = contas.filter(tipo=tipo)
    return render(
        request,
        "contas/lista.html",
        {
            "contas": contas,
            "tipo": tipo,
            "tipos": Conta.TIPOS,
            "resumo": Conta.objects.values("tipo").annotate(n=Count("id")),
        },
    )


@admin_required
def detalhe_conta(request, pk):
    conta = get_object_or_404(Conta, pk=pk)
    form = ContaAdminForm(request.POST or None, instance=conta)
    if request.method == "POST" and form.is_valid():
        # o administrador não pode desativar nem rebaixar a própria conta por engano
        if conta.usuario_id == request.user.pk and (
            not form.cleaned_data["ativo"] or form.cleaned_data["tipo"] != Conta.TIPO_ADMIN
        ):
            messages.error(request, "Você não pode desativar nem rebaixar a sua própria conta.")
        else:
            form.save()
            messages.success(request, "Conta atualizada.")
            return redirect("contas_lista")
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": f"Conta de {conta.nome}",
            "subtitulo": f"{conta.email} · criada em {conta.criado_em:%d/%m/%Y}",
            "form": form,
            "voltar_url": "contas_lista",
            "botao": "Salvar alterações",
        },
    )
