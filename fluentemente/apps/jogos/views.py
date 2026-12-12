import json
from decimal import Decimal, InvalidOperation

from django.contrib.auth.decorators import login_required
from django.core.exceptions import PermissionDenied
from django.http import Http404, JsonResponse
from django.shortcuts import get_object_or_404, render
from django.urls import reverse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_POST

from apps.alunos.models import Aluno
from apps.contas.models import Conta
from apps.contas.permissoes import obter_conta, papel_do_usuario

from .catalogo import CATEGORIAS, atividades_para, obter_atividade
from .models import Jogo


def _publicos_permitidos(user):
    """Estudantes só abrem atividades de criança; os demais abrem todas."""
    if papel_do_usuario(user) == Conta.TIPO_ESTUDANTE:
        return ("crianca",)
    return ("crianca", "profissional")


@login_required
def lista_jogos(request):
    """Catálogo de atividades organizado por categoria."""
    obter_conta(request.user)
    permitidos = _publicos_permitidos(request.user)
    categoria = request.GET.get("categoria", "")
    grupos = []
    for chave, rotulo in CATEGORIAS:
        if categoria and categoria != chave:
            continue
        itens = [a for a in atividades_para() if a.categoria == chave and a.publico in permitidos]
        if itens:
            grupos.append({"chave": chave, "rotulo": rotulo, "atividades": itens})
    return render(
        request,
        "jogos/lista.html",
        {"grupos": grupos, "categorias": CATEGORIAS, "categoria": categoria},
    )


@login_required
def historico(request):
    """Histórico de atividades realizadas pelos alunos que a pessoa pode ver."""
    alunos = Aluno.objects.visiveis_para(request.user)
    jogos = Jogo.objects.filter(aluno__in=alunos).select_related("aluno").order_by("-data")
    aluno_id = request.GET.get("aluno", "")
    if aluno_id.isdigit():
        jogos = jogos.filter(aluno_id=int(aluno_id))
    return render(
        request,
        "jogos/historico.html",
        {"jogos": jogos[:200], "alunos": alunos.order_by("nome"), "aluno_id": aluno_id},
    )


@login_required
def detalhe_jogo(request, pk):
    alunos = Aluno.objects.visiveis_para(request.user)
    jogo = get_object_or_404(Jogo.objects.select_related("aluno"), pk=pk, aluno__in=alunos)
    return render(request, "jogos/detalhe.html", {"jogo": jogo, "atividade": obter_atividade(jogo.atividade)})


@ensure_csrf_cookie
@login_required
def atividade(request, template_name):
    """Abre a página de uma atividade (templates/pages/<slug>.html)."""
    item = obter_atividade(template_name)
    if item is None:
        raise Http404("Atividade não encontrada")
    if item.publico not in _publicos_permitidos(request.user):
        raise PermissionDenied

    alunos = Aluno.objects.visiveis_para(request.user).filter(ativo=True).order_by("nome")
    aluno_fixo = None
    if papel_do_usuario(request.user) == Conta.TIPO_ESTUDANTE:
        proprio = alunos.first()
        aluno_fixo = proprio.pk if proprio else None
    config = {
        "url": reverse("jogos_registrar"),
        "urlAlunos": reverse("aluno_novo"),
        "atividade": {"slug": item.slug, "titulo": item.titulo, "categoria": item.categoria},
        "alunos": [{"id": a.pk, "nome": a.nome} for a in alunos[:300]],
        "alunoFixo": aluno_fixo,
    }
    return render(request, f"pages/{item.slug}.html", {"atividade": item, "registro_config": config})


def _inteiro(valor, maximo=1000):
    try:
        numero = int(valor)
    except (TypeError, ValueError):
        return None
    return numero if 0 <= numero <= maximo else None


@require_POST
@login_required
def registrar(request):
    """Guarda o resultado de uma atividade (chamado por js/registro-atividade.js)."""
    try:
        dados = json.loads(request.body.decode("utf-8"))
        if not isinstance(dados, dict):
            raise ValueError
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"erro": "Dados inválidos."}, status=400)

    item = obter_atividade(dados.get("atividade"))
    if item is None or item.publico not in _publicos_permitidos(request.user):
        return JsonResponse({"erro": "Atividade desconhecida."}, status=400)

    try:
        aluno_id = int(dados.get("aluno"))
    except (TypeError, ValueError):
        return JsonResponse({"erro": "Escolha um aluno."}, status=400)
    # só aceita alunos que a pessoa realmente pode ver
    aluno = Aluno.objects.visiveis_para(request.user).filter(pk=aluno_id).first()
    if aluno is None:
        return JsonResponse({"erro": "Aluno não encontrado."}, status=404)

    pontuacao = None
    if dados.get("pontuacao") is not None:
        try:
            pontuacao = Decimal(str(dados["pontuacao"]))
        except InvalidOperation:
            pontuacao = None
        if pontuacao is not None and not Decimal("0") <= pontuacao <= Decimal("100"):
            pontuacao = None

    jogo = Jogo.objects.create(
        aluno=aluno,
        nome=item.titulo,
        atividade=item.slug,
        categoria=item.categoria,
        resultado=str(dados.get("resultado") or "")[:150],
        acertos=_inteiro(dados.get("acertos")),
        total=_inteiro(dados.get("total")),
        pontuacao=pontuacao,
        registrado_por=request.user,
    )
    return JsonResponse({"ok": True, "id": jogo.pk})
