from pathlib import Path
import re

root = Path(r'C:\projetos\fluentemente')
pages_dir = root / 'templates' / 'pages'
css_dir = root / 'static' / 'css'
js_dir = root / 'static' / 'js'
css_dir.mkdir(exist_ok=True)
js_dir.mkdir(exist_ok=True)

for html_path in sorted(pages_dir.glob('*.html')):
    name = html_path.stem
    text = html_path.read_text(encoding='utf-8')
    if '{% load static %}' not in text:
        text = text.replace('<!DOCTYPE html>', '{% load static %}\n<!DOCTYPE html>', 1)

    style_pattern = re.compile(r'<style[^>]*>(.*?)</style>', re.S | re.I)
    script_pattern = re.compile(r'<script(?![^>]*src)[^>]*>(.*?)</script>', re.S | re.I)

    def repl_style(match):
        css_path = css_dir / f'{name}.css'
        css_path.write_text(match.group(1).strip() + '\n', encoding='utf-8')
        return f"<link rel=\"stylesheet\" href=\"{{% static 'css/{name}.css' %}}\">"

    def repl_script(match):
        js_path = js_dir / f'{name}.js'
        js_path.write_text(match.group(1).strip() + '\n', encoding='utf-8')
        return f"<script src=\"{{% static 'js/{name}.js' %}}\"></script>"

    text = style_pattern.sub(repl_style, text, count=1)
    text = script_pattern.sub(repl_script, text, count=1)
    text = text.replace('href="index.html"', 'href="{% url \'index\' %}"')
    text = text.replace("href='index.html'", "href='{% url 'index' %}'")
    text = text.replace("window.location.href='index.html'", "window.location.href='/'")
    text = text.replace('window.location.href="index.html"', 'window.location.href="/"')
    html_path.write_text(text, encoding='utf-8')
