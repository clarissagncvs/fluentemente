# Revisão de segurança

**Data:** 12/12/2026

**Escopo:** revisão estática das configurações e dos fluxos Django de autenticação, autorização, CSRF, exposição de dados e validação de entrada.

**Resultado inicial:** dois problemas de configuração com impacto em produção. A cópia da raiz foi corrigida; a cópia `fluentemente/` permanece sem alterações.

## Achados

### 1. Chave secreta conhecida e modo debug habilitado por padrão

- **Severidade:** Crítica
- **Confiança:** 10/10
- **Arquivos:** [`fluentemente/setup/settings.py`](fluentemente/setup/settings.py#L27-L30) e [`setup/settings.py`](setup/settings.py#L27-L30)
- **Evidência:** `SECRET_KEY` usa `dev-secret-key` como fallback e `DEBUG` assume `1` quando as variáveis de ambiente não estão definidas.
- **Condição:** a aplicação é publicada sem definir `DJANGO_SECRET_KEY` e `DJANGO_DEBUG`.
- **Impacto:** uma chave conhecida pode comprometer valores assinados pelo Django, incluindo tokens de redefinição de senha; `DEBUG` pode expor rastreamentos e detalhes internos em respostas de erro.

### 2. Cookies sem `Secure` e sem política explícita de HTTPS/HSTS

- **Severidade:** Alta
- **Confiança:** 9/10
- **Arquivos:** [`fluentemente/setup/settings.py`](fluentemente/setup/settings.py#L157-L158) e [`setup/settings.py`](setup/settings.py#L134-L135)
- **Evidência:** a cópia interna define `CSRF_COOKIE_SECURE` e `SESSION_COOKIE_SECURE` com base em `not DEBUG`; a cópia da raiz define ambos como `False`. Como `DEBUG` é habilitado por padrão, os cookies ficam sem `Secure` na configuração padrão. Não há configuração explícita de HSTS ou redirecionamento HTTPS nesses arquivos.
- **Condição:** a aplicação é acessível por HTTP ou opera com tráfego HTTP/HTTPS misto.
- **Impacto:** cookies podem ser enviados sem criptografia em conexões HTTP, expondo sessões e aumentando o risco de sequestro de sessão.

## Remediação da cópia da raiz

- `DEBUG` agora é desativado por padrão e aceita apenas `0` ou `1`.
- Sem `DJANGO_SECRET_KEY`, o servidor falha ao iniciar fora do modo de desenvolvimento; no modo de desenvolvimento, usa uma chave aleatória para o processo.
- Cookies de sessão e CSRF usam `Secure` fora do modo de desenvolvimento.
- HTTPS é obrigatório por redirecionamento e HSTS é habilitado fora do modo de desenvolvimento.
- HSTS para subdomínios e preload permanecem desativados até confirmar HTTPS em todos os subdomínios.
- Corrigida a grafia da configuração `SECURE_CONTENT_TYPE_NOSNIFF`.
- `.env.example` documenta o perfil local; em produção configure uma chave persistente e `DJANGO_DEBUG=0`.

## Validação

- Em modo local (`DJANGO_DEBUG=1`), a chave gerada existe e cookies seguros, redirecionamento HTTPS e HSTS ficam desativados.
- Em modo produção (`DJANGO_DEBUG=0` com chave configurada), cookies seguros, redirecionamento HTTPS e HSTS de um ano ficam ativos.
- Sem `DJANGO_SECRET_KEY` e `DJANGO_DEBUG=0`, o servidor interrompe a inicialização com uma mensagem explícita.
- A verificação `check --deploy` ainda recomenda habilitar HSTS em subdomínios/preload após confirmar que o domínio inteiro aceita HTTPS; a chave curta usada no teste também gerou o aviso `security.W009`.
- No banco PostgreSQL, as migrations dos seis apps foram geradas e aplicadas; `showmigrations` confirmou o estado aplicado.
- `python manage.py test` passou com 4 testes na cópia da raiz e com 20 testes na cópia interna.
- `python manage.py makemigrations --check --dry-run`: nenhuma migration pendente.
- A `.venv` encontrada na raiz aponta para um Python 3.15 ausente; a validação foi executada usando a `.venv` dentro de `fluentemente`.

## Observações

O repositório contém duas cópias diferentes do projeto, na raiz e em `fluentemente/`. Os achados de configuração foram encontrados nas duas cópias. Este relatório registra os riscos, mas não altera as configurações nem substitui uma revisão de implantação.
