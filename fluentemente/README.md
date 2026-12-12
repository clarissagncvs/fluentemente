# FluenteMente

Plataforma educacional e psicopedagógica (Django) para apoiar a alfabetização do 1º ao 5º ano.

## Como rodar
```bash
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations alunos avaliacoes contas jogos organizacoes relatorios
python manage.py migrate
python manage.py createsuperuser                        # vira "administrador"
python manage.py runserver
python manage.py test                                   # testes automatizados
```
Abra http://127.0.0.1:8000/ (login). Variáveis opcionais em `.env`: `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`.
Se você já tem um `db.sqlite3` do projeto anterior, o `makemigrations` gera só campos novos (todos opcionais).

## Papéis
| Papel | Acessa |
|---|---|
| estudante | Minha área + atividades infantis (o resultado é salvo sozinho) |
| responsável | Painel, alunos que cadastrou/acompanha, avaliações e relatórios (leitura) |
| professor / psicopedagogo | Tudo de responsável + avaliações, relatórios, ferramentas de aplicação e alunos da sua organização |
| administrador | Tudo + Contas (tipo, organização, ativar/desativar) e Organizações |

Cadastro público só cria responsável, professor ou psicopedagogo; organização e administrador são definidos por um administrador (menu Contas).

## Estrutura
- `apps/<app>/` models, forms, views, urls (alunos, avaliacoes, contas, jogos, organizacoes, relatorios)
- `apps/jogos/catalogo.py` lista única das atividades (título, categoria, público)
- `templates/base.html` + `partials/` (menu por papel, mensagens, campos, robô); `templates/pages/` atividades
- `static/css` (`layout.css`, `app.css`, `tema.css`, `acessibilidade.css`…), `static/js`
- Mascote: `static/assets/robo/` (peças) + `robo.js`/`robo.css`; use `{% include "partials/robo.html" %}`

## Mascote (robo.js)
`emocao('feliz'|'curioso'|'atento'|...)`, `pose('acenar'|'joinha'|'cobrir'|...)`, `falar(texto)`, `olhar(x,y)`, `inclinar(graus)`, `cobrirOlhos(true)`, `comemorar()`, `seguirPonteiro()`.
