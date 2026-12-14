# Prompt para o ChatGPT — como hospedar o site FluenteMente

Copia tudo o que está dentro do bloco abaixo e cola no ChatGPT.

---

```text
Você é um professor de programação que ensina pessoas iniciantes. Explique em
português do Brasil, com passos numerados e comandos prontos para copiar.

CONTEXTO DO MEU PROJETO
- É um projeto Django 6.1 chamado FluenteMente, feito para o meu TCC.
- O código está no GitHub: https://github.com/clarissagncvs/fluentemente
  (branch de teste: deploy/render-demo; a pasta do projeto Django é "fluentemente").
- O site tem login, painel de administração, área de alunos e 9 jogos de
  alfabetização. Os dados de demonstração são criados pelo comando
  "python manage.py carregar_demo" (contas: admin, coordenacao, professor,
  psicopedagoga, responsavel, aluno — senha Fluente12345).
- Hoje o site só roda na minha máquina com "python manage.py runserver".
- Eu já criei estes arquivos para o Render: render.yaml e render_start.sh.
- O banco de dados em desenvolvimento é SQLite; o código também aceita
  PostgreSQL (variáveis DB_ENGINE, MODERN_DB_NAME, DB_USER, DB_PASSWORD,
  DB_HOST, DB_PORT).
- Já instalei gunicorn e whitenoise, e o settings.py já aceita o domínio do
  Render e serve os arquivos estáticos com collectstatic.

O QUE EU PRECISO APRENDER
1. Qual serviço de hospedagem escolher para um projeto Django com banco de dados
   e upload de pouco tráfego, pensando em custo (prefiro opções gratuitas ou
   baratas) e em facilidade para iniciante. Compare Render, Railway, Fly.io,
   PythonAnywhere e Vercel em uma tabela curta: preço, se aceita Django, se
   guarda o banco, se dorme por inatividade.
2. Ensine a publicar no Render, começando do zero: criar conta, conectar o
   GitHub, criar o serviço Blueprint, escolher o branch certo, esperar o build
   e abrir o link público.
3. Explique o que cada arquivo de deploy faz e por que ele existe
   (render.yaml, render_start.sh, requirements.txt, collectstatic, whitenoise,
   gunicorn, ALLOWED_HOSTS, CSRF_TRUSTED_ORIGINS).
4. Mostre como trocar o SQLite por PostgreSQL no Render, incluindo como o site
   lê as credenciais do banco e como rodar as migrações.
5. Ensine a ler o log de deploy quando algo falha e liste os 5 erros mais comuns
   nesse cenário (ModuleNotFoundError, DisallowedHost, arquivos estáticos sem
   estilo, erro de migração, porta errada), com a correção de cada um.
6. Explique os limites do plano gratuito: o site dorme, o disco não é
   permanente, o banco gratuito expira. Diga o que fazer para uma apresentação
   ao vivo funcionar sem sustos.
7. Mostre como usar um domínio próprio, se eu quiser depois.
8. Diga o que eu devo tirar do repositório antes de publicar (segredos, .env,
   banco de dados local) e como criar as variáveis de ambiente com segurança.

FORMATO DA RESPOSTA
- Comece com um resumo de 5 linhas com o caminho mais simples para mim.
- Depois siga os passos numerados, cada um com: o objetivo, o que clicar ou
  digitar, e como saber se deu certo.
- Use blocos de código para comandos e variáveis.
- No final, uma lista de verificação com caixas para eu marcar e uma seção
  "se der erro, faça isso".
- Não invente telas do Render: se não tiver certeza de um nome de botão, diga
  que pode variar e explique onde procurar.
```

---

## Dicas para usar o prompt

1. Cole o bloco no ChatGPT e peça a resposta em partes se ficar longa.
2. Se ele sugerir outro serviço, pergunte: "isso guarda o banco de dados quando o site reinicia?"
3. Guarde os links e os comandos que ele der, para repetir no dia da apresentação.
