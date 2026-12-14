#!/usr/bin/env bash
# Arranque no Render: base de dados, dados de demonstração e servidor.
set -e

python manage.py migrate --noinput

# A conta de administrador (opcional) é criada antes da demonstração,
# para que o carregar_demo lhe ponha a senha da demonstração.
if [ -n "$DJANGO_SUPERUSER_USERNAME" ]; then
    python manage.py createsuperuser --noinput || true
fi

python manage.py carregar_demo

exec gunicorn setup.wsgi:application \
    --bind "0.0.0.0:$PORT" \
    --workers 2 \
    --timeout 60 \
    --access-logfile -
