"""Cria dados de demonstração para testes e apresentações.

Uso:
    python manage.py carregar_demo

Cria uma organização, uma conta para cada tipo de usuário, três alunos e
atividades/avaliações/relatórios de exemplo. Pode rodar mais de uma vez:
os registros são atualizados, não duplicados.
"""

from datetime import date, timedelta
from decimal import Decimal

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from apps.alunos.models import Aluno
from apps.avaliacoes.models import Avaliacao
from apps.contas.models import Conta
from apps.jogos.models import Jogo
from apps.organizacoes.models import Organizacao
from apps.relatorios.models import Relatorio

SENHA = "Fluente12345"

CONTAS = [
    ("professor", "Ana Lima", "ana.lima@fluentemente.demo", Conta.TIPO_PROFESSOR),
    ("psicopedagoga", "Marina Costa", "marina.costa@fluentemente.demo", Conta.TIPO_PSICOPEDAGOGO),
    ("responsavel", "Carlos Souza", "carlos.souza@fluentemente.demo", Conta.TIPO_RESPONSAVEL),
    ("aluno", "João Pedro Souza", "joao.souza@fluentemente.demo", Conta.TIPO_ESTUDANTE),
    ("coordenacao", "Rita Alves", "rita.alves@fluentemente.demo", Conta.TIPO_ADMIN),
]

ATIVIDADES_JOAO = [
    ("leitura_palavras", "Leitura de Palavras", "leitura", 18, 20, 90, 18),
    ("cf", "Consciência Fonológica", "cognitivo", 7, 10, 70, 14),
    ("vocabulario", "Vocabulário", "cognitivo", 9, 12, 75, 10),
    ("ran", "RAN — Nomeação Rápida", "cognitivo", 11, 12, 92, 6),
    ("tabuada", "Matemática", "matematica", 14, 20, 70, 2),
]

ATIVIDADES_MARIA = [
    ("leitura_palavras", "Leitura de Palavras", "leitura", 17, 20, 85, 9),
    ("tabuada", "Matemática", "matematica", 12, 20, 60, 4),
]

ATIVIDADES_MIGUEL = [
    ("memoria", "Memória Fonológica", "cognitivo", 8, 10, 80, 7),
    ("simais", "SIMAIS Alfa", "leitura", 13, 20, 65, 3),
]


class Command(BaseCommand):
    help = "Cria contas, alunos e atividades de demonstração para a apresentação."

    @transaction.atomic
    def handle(self, *args, **opcoes):
        org, _ = Organizacao.objects.get_or_create(
            nome="Escola Municipal Vila Nova",
            defaults={"cidade": "Natal/RN", "descricao": "Turmas de alfabetização do 1º ao 5º ano."},
        )

        contas = {}
        for username, nome, email, tipo in CONTAS:
            usuario, criado = User.objects.get_or_create(
                username=username,
                defaults={"email": email, "first_name": nome.split(" ")[0], "last_name": " ".join(nome.split(" ")[1:])},
            )
            if criado or not usuario.check_password(SENHA):
                usuario.set_password(SENHA)
                usuario.save()
            conta, _ = Conta.objects.update_or_create(
                usuario=usuario,
                defaults={"nome": nome, "email": email, "tipo": tipo, "organizacao": org, "ativo": True},
            )
            contas[username] = conta

        prof = contas["professor"].usuario
        psico = contas["psicopedagoga"].usuario
        resp = contas["responsavel"].usuario
        aluno_user = contas["aluno"].usuario

        joao, _ = Aluno.objects.update_or_create(
            usuario=aluno_user,
            defaults={
                "nome": "João Pedro Souza",
                "idade": 8,
                "serie": "3º ano",
                "observacoes": "Estudante do 3º ano. Boa leitura de palavras; troca de letras na escrita.",
                "criado_por": prof,
                "organizacao": org,
            },
        )
        joao.responsaveis.set([resp])

        maria, _ = Aluno.objects.update_or_create(
            nome="Maria Clara Souza",
            criado_por=prof,
            defaults={"idade": 7, "serie": "2º ano", "organizacao": org, "observacoes": "Irmã do João Pedro."},
        )
        maria.responsaveis.set([resp])

        miguel, _ = Aluno.objects.update_or_create(
            nome="Miguel Santos",
            criado_por=psico,
            defaults={"idade": 9, "serie": "4º ano", "organizacao": org},
        )
        miguel.responsaveis.set([resp])

        self._atividades(joao, ATIVIDADES_JOAO, aluno_user)
        self._atividades(maria, ATIVIDADES_MARIA, prof)
        self._atividades(miguel, ATIVIDADES_MIGUEL, psico)

        avaliacoes = [
            (joao, "Fluência leitora — precisão e ritmo", Decimal("8.50"), "leitura", prof, 12,
             "Lê com fluidez; precisa de atenção à entonação em frases longas."),
            (joao, "Produção escrita — ditado de palavras", Decimal("6.50"), "escrita", prof, 8,
             "Troca p/b e confunde dígrafos. Retomar em pequenos grupos."),
            (joao, "Consciência fonológica — CONFIAS", Decimal("7.80"), "cognitivo", psico, 5,
             "Bom desempenho em sílabas; dificuldade em rima e aliteração."),
            (maria, "Leitura de palavras — sondagem inicial", Decimal("5.50"), "leitura", prof, 15,
             "Ainda lê sílaba por sílaba. Iniciar apoio com jogos de consciência fonológica."),
            (miguel, "Matemática — operações e problemas", Decimal("8.00"), "matematica", psico, 6, ""),
        ]
        for aluno, nome, nota, tipo, avaliador, dias, obs in avaliacoes:
            Avaliacao.objects.update_or_create(
                aluno=aluno,
                nome=nome,
                defaults={
                    "nota": nota,
                    "tipo": tipo,
                    "avaliador": avaliador,
                    "observacoes": obs,
                    "aplicada_em": date.today() - timedelta(days=dias),
                },
            )

        relatorios = [
            (joao, "Relatório de acompanhamento — 3º bimestre", Relatorio.TIPO_MANUAL, prof, 7,
             "João Pedro evoluiu na leitura de palavras e frases curtas. A fluência ainda é lenta, "
             "mas a precisão melhorou. Na escrita, mantém trocas de letras e precisa de ditados "
             "curtos e frequentes. Segue em acompanhamento com a psicopedagoga."),
            (joao, "Resumo automático das atividades", Relatorio.TIPO_AUTOMATICO, prof, 2,
             "5 atividades registradas nos últimos 20 dias. Aproveitamento médio de 79%."),
            (maria, "Plano de intervenção — consciência fonológica", Relatorio.TIPO_MANUAL, prof, 10,
             "Priorizar jogos de rima, aliteração e contagem de sílabas. Reavaliar em 30 dias."),
        ]
        for aluno, titulo, tipo, autor, dias, conteudo in relatorios:
            relatorio, _ = Relatorio.objects.update_or_create(
                aluno=aluno, titulo=titulo, defaults={"tipo": tipo, "autor": autor, "conteudo": conteudo}
            )
            Relatorio.objects.filter(pk=relatorio.pk).update(criado_em=timezone.now() - timedelta(days=dias))

        # A conta de administrador também recebe a senha da demonstração.
        admin = User.objects.filter(username="admin").first()
        if admin and not admin.check_password(SENHA):
            admin.set_password(SENHA)
            admin.save()

        self.stdout.write(self.style.SUCCESS(
            f"Demonstração pronta: {len(contas)} contas novas (senha {SENHA}), "
            f"{Aluno.objects.count()} alunos, {Jogo.objects.count()} atividades, "
            f"{Avaliacao.objects.count()} avaliações e {Relatorio.objects.count()} relatórios."
        ))

    def _atividades(self, aluno, lista, autor):
        for atividade, nome, categoria, acertos, total, pontuacao, dias in lista:
            jogo, _ = Jogo.objects.update_or_create(
                aluno=aluno,
                atividade=atividade,
                defaults={
                    "nome": nome,
                    "categoria": categoria,
                    "acertos": acertos,
                    "total": total,
                    "pontuacao": Decimal(str(pontuacao)),
                    "resultado": f"{acertos} de {total} ({pontuacao}%)",
                    "registrado_por": autor,
                },
            )
            Jogo.objects.filter(pk=jogo.pk).update(data=timezone.now() - timedelta(days=dias))
