from django.contrib import messages
from django.db.models import Avg, Count
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from apps.avaliacoes.models import Avaliacao
from apps.contas.models import Conta
from apps.contas.permissoes import adulto_required, obter_conta, papel_requerido, profissional_required
from apps.jogos.catalogo import CATEGORIAS, atividades_para
from apps.jogos.models import Jogo
from apps.relatorios.models import Relatorio

from .forms import AcessoAlunoForm, AlunoForm
from .models import Aluno


def _aluno_visivel(request, pk):
    """404 tanto se o aluno não existe quanto se a pessoa não pode vê-lo (não revela que existe)."""
    return get_object_or_404(Aluno.objects.visiveis_para(request.user), pk=pk)


def _pode_editar(user, aluno):
    conta = obter_conta(user)
    return user.is_superuser or conta.eh_profissional or aluno.criado_por_id == user.pk


@adulto_required
def lista_alunos(request):
    alunos = Aluno.objects.visiveis_para(request.user).order_by("nome")
    busca = request.GET.get("q", "").strip()
    serie = request.GET.get("serie", "")
    if busca:
        alunos = alunos.filter(nome__icontains=busca)
    if serie:
        alunos = alunos.filter(serie=serie)
    return render(
        request,
        "alunos/lista.html",
        {"alunos": alunos, "busca": busca, "serie": serie, "series": Aluno.SERIES},
    )


@adulto_required
def novo_aluno(request):
    form = AlunoForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        aluno = form.save(commit=False)
        aluno.criado_por = request.user
        aluno.organizacao = obter_conta(request.user).organizacao
        aluno.save()
        # quem não é profissional (ex.: o pai/mãe) fica como responsável para continuar vendo o aluno
        aluno.responsaveis.add(request.user)
        messages.success(request, f"{aluno.nome} foi cadastrado(a).")
        return redirect("aluno_detalhe", pk=aluno.pk)
    return render(
        request,
        "form_pagina.html",
        {"titulo": "Novo aluno", "form": form, "voltar_url": "alunos_lista", "botao": "Cadastrar aluno"},
    )


@adulto_required
def detalhe_aluno(request, pk):
    aluno = _aluno_visivel(request, pk)
    jogos = Jogo.objects.filter(aluno=aluno)
    por_categoria = []
    for categoria, rotulo in CATEGORIAS:
        dados = jogos.filter(categoria=categoria).aggregate(n=Count("id"), media=Avg("pontuacao"))
        if dados["n"]:
            por_categoria.append({"rotulo": rotulo, "n": dados["n"], "media": round(dados["media"] or 0)})
    return render(
        request,
        "alunos/detalhe.html",
        {
            "aluno": aluno,
            "jogos": jogos.order_by("-data")[:10],
            "total_jogos": jogos.count(),
            "media_geral": jogos.aggregate(m=Avg("pontuacao"))["m"],
            "por_categoria": por_categoria,
            "avaliacoes": Avaliacao.objects.filter(aluno=aluno).order_by("-aplicada_em", "-criado_em")[:8],
            "relatorios": Relatorio.objects.filter(aluno=aluno).order_by("-criado_em")[:5],
            "pode_editar": _pode_editar(request.user, aluno),
        },
    )


@adulto_required
def editar_aluno(request, pk):
    aluno = _aluno_visivel(request, pk)
    if not _pode_editar(request.user, aluno):
        messages.error(request, "Você não tem permissão para editar este aluno.")
        return redirect("aluno_detalhe", pk=aluno.pk)
    form = AlunoForm(request.POST or None, instance=aluno)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Dados do aluno atualizados.")
        return redirect("aluno_detalhe", pk=aluno.pk)
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": f"Editar {aluno.nome}",
            "form": form,
            "voltar_url": "alunos_lista",
            "botao": "Salvar alterações",
        },
    )


@adulto_required
def excluir_aluno(request, pk):
    aluno = _aluno_visivel(request, pk)
    if not _pode_editar(request.user, aluno):
        messages.error(request, "Você não tem permissão para excluir este aluno.")
        return redirect("aluno_detalhe", pk=aluno.pk)
    if request.method == "POST":
        nome = aluno.nome
        aluno.delete()
        messages.success(request, f"{nome} foi removido(a), junto com avaliações, atividades e relatórios.")
        return redirect("alunos_lista")
    return render(
        request,
        "confirmar_exclusao.html",
        {
            "objeto": aluno.nome,
            "aviso": "Todo o histórico (atividades, avaliações e relatórios) deste aluno também será apagado.",
            "voltar": {"url_name": "aluno_detalhe", "pk": aluno.pk},
        },
    )


@profissional_required
def criar_acesso(request, pk):
    """Cria o login do estudante para ele usar as atividades sozinho."""
    aluno = _aluno_visivel(request, pk)
    if aluno.usuario_id:
        messages.warning(request, "Este aluno já tem acesso.")
        return redirect("aluno_detalhe", pk=aluno.pk)
    form = AcessoAlunoForm(request.POST or None, aluno=aluno)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, f"Acesso criado: {form.cleaned_data['username']}. Entregue a senha ao aluno.")
        return redirect("aluno_detalhe", pk=aluno.pk)
    return render(
        request,
        "form_pagina.html",
        {
            "titulo": f"Criar acesso para {aluno.nome}",
            "subtitulo": "O aluno entra com este usuário e senha e vê apenas as atividades dele.",
            "form": form,
            "voltar_url": "alunos_lista",
            "botao": "Criar acesso",
        },
    )


@papel_requerido(Conta.TIPO_ESTUDANTE)
def minha_area(request):
    """Área do estudante: atividades organizadas por categoria e o próprio progresso."""
    aluno = Aluno.objects.filter(usuario=request.user).first()
    jogos = Jogo.objects.filter(aluno=aluno) if aluno else Jogo.objects.none()
    grupos = []
    feitas = {item["atividade"]: item["n"] for item in jogos.values("atividade").annotate(n=Count("id"))}
    for categoria, rotulo in CATEGORIAS:
        itens = [a for a in atividades_para("crianca") if a.categoria == categoria]
        if itens:
            grupos.append({"rotulo": rotulo, "atividades": [(a, feitas.get(a.slug, 0)) for a in itens]})
    return render(
        request,
        "alunos/minha_area.html",
        {
            "aluno": aluno,
            "grupos": grupos,
            "total_jogos": jogos.count(),
            "atividades_feitas": len(feitas),
            "total_atividades": len(atividades_para("crianca")),
            "ultimos": jogos.order_by("-data")[:5],
        },
    )


@require_POST
@papel_requerido(Conta.TIPO_ADMIN, *Conta.TIPOS_PROFISSIONAIS)
def alternar_ativo(request, pk):
    """Arquiva/reativa um aluno sem apagar o histórico."""
    aluno = _aluno_visivel(request, pk)
    ativo = not aluno.ativo
    # update() evita revalidar dados antigos (ex.: idade fora da faixa) só para arquivar
    Aluno.objects.filter(pk=aluno.pk).update(ativo=ativo)
    messages.success(request, f"{aluno.nome} agora está {'ativo(a)' if ativo else 'arquivado(a)'}.")
    return redirect("aluno_detalhe", pk=aluno.pk)
