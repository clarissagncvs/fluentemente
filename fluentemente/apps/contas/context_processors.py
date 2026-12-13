from .models import Conta
from .permissoes import conta_ou_none, papel_do_usuario


def conta_atual(request):
    """Deixa o papel da pessoa disponível em todos os templates (menu, botões...)."""
    user = getattr(request, "user", None)
    conta = conta_ou_none(user)
    papel = papel_do_usuario(user, conta)
    return {
        "conta_atual": conta,
        "papel": papel,
        "eh_profissional": papel in Conta.TIPOS_PROFISSIONAIS,
        "eh_estudante": papel == Conta.TIPO_ESTUDANTE,
        "eh_admin": papel == Conta.TIPO_ADMIN,
        "nome_exibicao": (conta.nome if conta else (user.get_username() if user else "")),
    }
