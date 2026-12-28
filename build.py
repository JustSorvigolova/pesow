#!/usr/bin/env python3
"""Собирает index.html из частей в src/. Запуск: python3 build.py"""
import pathlib
root = pathlib.Path(__file__).resolve().parent
html = (root / 'src' / 'index.tpl.html').read_text(encoding='utf8')
for name in ('app.css', 'format.js', 'store.js', 'disk.js', 'lock.js', 'app.js'):
    mark = '/*{{%s}}*/' % name
    assert mark in html, name
    html = html.replace(mark, (root / 'src' / name).read_text(encoding='utf8').rstrip('\n'))
assert '</script' not in html.split('<script>', 1)[1].replace('</script>\n<script>', '').rsplit('</script>', 1)[0], 'закрывающий тег внутри кода'
(root / 'index.html').write_text(html, encoding='utf8')
print('index.html', len(html.encode('utf8')), 'bytes')
