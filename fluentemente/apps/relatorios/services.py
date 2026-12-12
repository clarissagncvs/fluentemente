"""Resumo automático de um aluno a partir do que já está registrado no sistema.

É só um levantamento de números (atividades e avaliações); a análise pedagógica continua
sendo do profissional, por isso o texto termina com um espaço para as observações dele.
"""

from datetime import timedelta

from django.db.models import Avg, Count
from django.utils import timezone

from apps.avaliacoes.models import Avaliacao
from apps.jogos.catalogo import CATEGORIAS
from apps.jogos.models import Jogo


def gerar_texto(aluno):
    hoje = timezone.localdate()
    jogos = Jogo.objects.filter(aluno=aluno)
    recentes = jogos.filter(data__gte=timezone.now() - timedelta(days=30))
    linhas = [
        f"Aluno(a): {aluno.nome}",
        f"Ano escolar: {aluno.serie or 'não informado'} · Idade: {aluno.idade or 'não informada'}",
        f"Resumo gerado em {hoje:%d/%m/%Y}.",
        "",
        "ATIVIDADES",
        f"- Atividades realizadas no total: {jogos.count()}",
        f"- Nos últimos 30 dias: {recentes.count()}",
    ]
    media = jogos.aggregate(m=Avg("pontuacao"))["m"]
    if media is not None:
        linhas.append(f"- Aproveitamento médio: {round(media)}%")

    por_categoria = {d["categoria"]: d for d in jogos.values("categoria").annotate(n=Count("id"), m=Avg("pontuacao"))}
    if por_categoria:
        linhas += ["", "POR ÁREA"]
        for chave, rotulo in CATEGORIAS:
            dados = por_categoria.get(chave)
            if dados:
                aproveitamento = f"{round(dados['m'])}%" if dados["m"] is not None else "sem pontuação"
                linhas.append(f"- {rotulo}: {dados['n']} atividade(s), aproveitamento médio {aproveitamento}")

    avaliacoes = Avaliacao.objects.filter(aluno=aluno).order_by("-aplicada_em")[:10]
    linhas += ["", "AVALIAÇÕES"]
    if avaliacoes:
        for avaliacao in avaliacoes:
            linhas.append(
                f"- {avaliacao.aplicada_em:%d/%m/%Y} · {avaliacao.nome} ({avaliacao.get_tipo_display()}): "
                f"nota {avaliacao.nota} — {avaliacao.nivel()}"
            )
    else:
        linhas.append("- Nenhuma avaliação registrada.")

    linhas += [
        "",
        "OBSERVAÇÕES DO(A) PROFISSIONAL",
        "(escreva aqui a análise e as orientações — este resumo automático não substitui a avaliação profissional)",
    ]
    return "\n".join(linhas)
