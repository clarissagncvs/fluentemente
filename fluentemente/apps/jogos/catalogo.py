"""Catálogo das atividades do FluenteMente.

Cada atividade é uma página em templates/pages/<slug>.html. Este arquivo é a única fonte
da verdade sobre título, categoria e para quem a atividade é indicada:
  - "crianca":      o estudante joga/responde sozinho;
  - "profissional": ferramenta de aplicação e observação (professor/psicopedagogo).
"""

from collections import namedtuple

Atividade = namedtuple("Atividade", "slug titulo descricao categoria publico icone cor")

CATEGORIAS = [
    ("leitura", "Alfabetização e leitura"),
    ("escrita", "Escrita"),
    ("matematica", "Matemática"),
    ("cognitivo", "Desenvolvimento cognitivo"),
    ("avaliacao", "Avaliação e acompanhamento"),
]

ATIVIDADES = [
    Atividade("leitura_palavras", "Leitura de Palavras", "Palavras, frases e habilidades de leitura.", "leitura", "crianca", "i-leitura", "blue"),
    Atividade("simais", "SIMAIS Alfa", "Simulado e treino alinhados à matriz PRO-ALFA RN.", "leitura", "crianca", "i-escola", "indigo"),
    Atividade("cf", "Consciência Fonológica", "Jogos em 8 níveis com referência CONFIAS.", "cognitivo", "crianca", "i-sons", "violet"),
    Atividade("vocabulario", "Vocabulário", "Nomeação, categorização e inferência.", "cognitivo", "crianca", "i-vocabulario", "violet"),
    Atividade("ran", "RAN — Nomeação Rápida", "Atividades por tema e referências por idade.", "cognitivo", "crianca", "i-raio", "teal"),
    Atividade("memoria", "Memória Fonológica", "Exercícios de memória e span crescente.", "cognitivo", "crianca", "i-memoria", "amber"),
    Atividade("tabuada", "Matemática", "Operações e problemas do 1º ao 5º ano.", "matematica", "crianca", "i-matematica", "pink"),
    Atividade("escrita", "Avaliação de Escrita", "Hipóteses de escrita, ortografia e ditado.", "escrita", "profissional", "i-escrita", "green"),
    Atividade("fluencia", "Fluência Leitora", "Precisão, ritmo de leitura e acessibilidade.", "avaliacao", "profissional", "i-fluencia", "amber"),
    Atividade("checklist", "Checklist de Fluência", "Rastreio por observação e habilidades.", "avaliacao", "profissional", "i-checklist", "teal"),
]

_POR_SLUG = {a.slug: a for a in ATIVIDADES}


def obter_atividade(slug):
    return _POR_SLUG.get(slug)


def atividades_para(publico=None):
    """Todas as atividades, ou só as de um público ("crianca" / "profissional")."""
    return [a for a in ATIVIDADES if publico is None or a.publico == publico]


def rotulo_categoria(categoria):
    return dict(CATEGORIAS).get(categoria, categoria)
