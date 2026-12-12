# Revisão de segurança

**Data:** 12/12/2026

**Escopo:** revisão estática das configurações e dos fluxos Django de autenticação, autorização, CSRF, exposição de dados e validação de entrada.

**Resultado:** dois problemas de configuração com impacto em produção. Nenhum código foi alterado nesta revisão.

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

## Validação

- `python manage.py check`: sem problemas no projeto interno.
- `python manage.py test` na pasta `fluentemente`: 20 testes passaram.
- A `.venv` encontrada na raiz aponta para um Python 3.15 ausente; a validação foi executada usando a `.venv` dentro de `fluentemente`.

## Observações

O repositório contém duas cópias diferentes do projeto, na raiz e em `fluentemente/`. Os achados de configuração foram encontrados nas duas cópias. Este relatório registra os riscos, mas não altera as configurações nem substitui uma revisão de implantação.
