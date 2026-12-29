from pathlib import Path
import re

root = Path(__file__).resolve().parent
css_path = Path('/tmp/salarweb-tailwind.css')
css = css_path.read_text(encoding='utf-8').strip()
for html_path in sorted(root.glob('*.html')):
    html = html_path.read_text(encoding='utf-8')
    updated, count = re.subn(r'<style>.*?</style>', lambda _match: '<style>\n' + css + '\n</style>', html, count=1, flags=re.S)
    if count != 1:
        raise SystemExit(f'Could not find an inline style block in {html_path.name}')
    html_path.write_text(updated, encoding='utf-8')
    print(f'Tailwind CSS embedded into {html_path.name}')
