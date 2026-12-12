# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**FluenteMente** — Plataforma educacional e psicopedagógica (Django) para apoiar a alfabetização do 1º ao 5º ano.

### Tech Stack
- **Framework**: Django 6.1
- **Database**: SQLite (dev) / PostgreSQL (prod via `psycopg2`)
- **Static files**: Served via Django staticfiles
- **Auth**: Django native auth + custom `Conta` profile model
- **Linting**: Flake8 (max-line-length=119, Black-compatible)
- **Python**: 3.14 (CI), 3.12+ recommended locally

---

## Common Commands

### Setup & Development
```bash
# Create venv & install deps
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt

# Database
python manage.py makemigrations alunos avaliacoes contas jogos organizacoes relatorios
python manage.py migrate
python manage.py createsuperuser  # creates "administrador"

# Run server
python manage.py runserver
# Open http://127.0.0.1:8000/ (login page)
```

### Testing
```bash
# All tests
python manage.py test

# Single app tests
python manage.py test apps.contas
python manage.py test apps.alunos.tests.AlunoModelTests.test_idade_validacao

# With coverage (if installed)
coverage run manage.py test && coverage report
```

### Linting
```bash
# Local (matches CI)
flake8 .

# Format with Black
black .
```

### Environment Variables (`.env`)
| Variable | Default | Description |
|----------|---------|-------------|
| `DJANGO_SECRET_KEY` | `dev-secret-key` | Secret key |
| `DJANGO_DEBUG` | `1` | Debug mode (0 for prod) |
| `DJANGO_ALLOWED_HOSTS` | `localhost,127.0.0.1` | Comma-separated hosts |
| `DJANGO_EMAIL_BACKEND` | `console.EmailBackend` | Email backend |
| `DJANGO_FROM_EMAIL` | `FluenteMente <nao-responda@fluentemente.local>` | From email |

---

## High-Level Architecture

### Apps Structure (`apps/`)
| App | Purpose | Key Models |
|-----|---------|------------|
| `alunos` | Student management, privacy rules | `Aluno`, `AlunoQuerySet.visiveis_para()` |
| `avaliacoes` | Professional assessments (grades, notes) | `Avaliacao` (tipos: leitura, escrita, matematica, cognitivo, outra) |
| `contas` | User profiles, roles, permissions | `Conta` (tipos: estudante, responsavel, professor, psicopedagogo, admin) |
| `jogos` | Game/activity tracking, results | `Jogo` (links to `Aluno`, stores `atividade`, `categoria`, scores) |
| `organizacoes` | Schools/clinics | `Organizacao` |
| `relatorios` | Reports (manual + automatic) | `Relatorio` (tipos: manual, automatico) |

### Core Data Relationships
```
User (Django auth) 
  ├─ 1:1 Conta (role, organizacao)
  ├─ 1:1 Aluno (if estudante)
  ├─ FK Aluno.criado_por (professor/responsavel)
  ├─ M2M Aluno.responsaveis
  ├─ FK Jogo.aluno, Jogo.registrado_por
  ├─ FK Avaliacao.aluno, Avaliacao.avaliador
  └─ FK Relatorio.aluno, Relatorio.autor
```

### Privacy / Access Control (Central Rule)
`AlunoQuerySet.visiveis_para(user)` — **single source of truth** for which students a user can see:
- **superuser / admin**: all students
- **professor / psicopedagogo**: students they created + students in their `organizacao`
- **responsavel**: students they created OR are linked as `responsavel`
- **estudante**: only themselves

### Activity System (`apps/jogos/catalogo.py`)
- Single source of truth for all activities (11 activities)
- Each activity = a template in `templates/pages/<slug>.html`
- Two audiences: `"crianca"` (student plays alone) vs `"profissional"` (teacher applies/observes)
- View: `apps.jogos.views.atividade` handles `<slug:template_name>/` route (catch-all, must be last in URLs)

### Frontend (templates, CSS, JS)
- **Bases**: `base.html` (área logada: topbar, sidebar, conteúdo), `base_atividade.html` (estende `base.html`; `{% extends %}` deve ser a 1ª tag), `base_login.html` (única página com cenário de giz de cera), `base_publico.html` (cadastro/recuperar senha, sem giz).
- **Atividades legadas** (`templates/pages/{cf,checklist,escrita,fluencia,memoria,ran,simais,tabuada,vocabulario}.html`) são HTML independentes que incluem `partials/tema_head.html` (CSS do design system + `atividades-tema.css`) e `partials/tema_fim.html` (robô + scripts). `leitura_palavras.html` estende `base_atividade.html`.
- **Partials**: `icones.html` (sprite SVG `#i-*`; incluir em toda base), `favicon.html`, `seletor_tema.html`, `menu_principal.html`, `robo.html`, `mensagens.html`, `campo.html`, `campo_publico.html`, `footer.html`.
- **CSS (ordem)**: `tokens.css` → `temas.css` → `components.css` → `robo.css` → CSS da página → `atividades-tema.css` → `acessibilidade.css`. Cores sempre por token (`var(--color-*)`); texto de marca usa `--color-brand-text`/`--color-brand-accent-text`; cores de atividade usam `color-mix(... var(--tint-mix|--ink-mix) ...)`, que se adaptam ao tema. Foco: `outline: var(--focus-ring)`. Fonte única: DM Sans (`--font-family-base`).
- **Temas**: `data-tema` no `<html>` = `claro` | `escuro` | `alto-contraste` | `suave` (`js/tema.js`, chave `fluentemente:tema`). Acessibilidade: `js/acessibilidade.js` (`fluentemente:acessibilidade`).
- **JS**: `layout.js` (sidebar, assistente), `robo.js` (API encadeável: `emocao()`, `pose()`, `falar()`, `olhar()`, `inclinar()`, `cobrirOlhos()`, `acenar()`, `comemorar()`, `seguirPonteiro()`), `login.js`, `inicio.js`, um JS por atividade.
- **Imagens do robô**: PNG em camadas em `static/assets/robo/` (tronco, braços, cabeça, `olhos/`, `bocas/`, `maos/`, `efeitos/`). Favicon em `static/img/favicon/`.
- Ao alterar CSS/JS, incremente o `?v=` nos templates.

### Role-Based Permissions (`apps/contas/permissoes.py`)
Helpers: `obter_conta`, `papel_do_usuario`, `eh_profissional`, `eh_admin`, decorator `papel_requerido(*papeis)`.

---

## Development Notes

### Adding a New Activity
1. Add entry to `apps/jogos/catalogo.py` (slug, title, description, category, publico, icon, color)
2. Create `templates/pages/<slug>.html` extending `base_atividade.html` (preferred) or, for standalone pages, copy the head pattern of `pages/cf.html`
3. Use mascot via `partials/tema_fim.html` / `robo.js` API

### Running Migrations for Specific Apps
```bash
python manage.py makemigrations <app1> <app2> ...
python manage.py migrate
```

### Debug Email
In development, emails print to console (configured via `EMAIL_BACKEND`).

### CI Pipeline
GitHub Actions (`.github/workflows/lint.yml`) runs `flake8` on push/PR to main/master/develop.