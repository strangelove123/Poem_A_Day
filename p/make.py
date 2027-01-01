"""Makes p/<poem>.html and p/<poem>.png for every poem: the page a shared link opens, and the picture messaging apps show for it.
Run it again after changing poems.js:  python3 p/make.py     (needs Google Chrome, and uses only this Mac)"""
import functools, html, http.server, json, os, re, shutil, subprocess, tempfile, threading
from concurrent.futures import ThreadPoolExecutor
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here); SITE = 'https://poetrytranslationproject.com/'
jsc = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
poems = json.loads(subprocess.run([jsc, os.path.join(root, 'poems.js'), '-e', 'print(JSON.stringify(POEMS.map(p => [p.key, p.by, p.tongue])))'], capture_output=True, text=True, check=True).stdout)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=root)); threading.Thread(target=server.serve_forever, daemon=True).start()
def shoot(key):
    out, d = os.path.join(here, key + '.png'), tempfile.mkdtemp()
    try:
        subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', '--user-data-dir=' + d, '--no-first-run', '--disable-extensions', '--use-mock-keychain', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=5000', '--screenshot=' + out, f'http://127.0.0.1:{server.server_port}/p/card.html?{key}'], capture_output=True, timeout=60)
        if open(out, 'rb').read(8) != b'\x89PNG\r\n\x1a\n': raise SystemExit('no picture for ' + key)
    finally: shutil.rmtree(d, ignore_errors=True)
PAGE = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>How would you translate this?</title>
<meta property="og:title" content="How would you translate this?"><meta property="og:description" content="{by}">
<meta property="og:image" content="{site}p/{key}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.png"><style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#fdfdfb;font:20px Georgia,serif}}a{{color:#1d6a52}}</style></head>
<body><a id="go" href="../#{key}">Open the poem</a><script>
/* Goes on to the poem, keeping the day and the sender from the address. It waits until the page is really on a screen, so an app that is only fetching the picture stays here. */
const go = '../' + (location.hash || '#{key}'); document.getElementById('go').href = go; requestAnimationFrame(() => requestAnimationFrame(() => location.replace(go)));
</script></body></html>
'''
for key, by, tongue in poems:
    assert re.fullmatch(r'[\w-]+', key), key
    open(os.path.join(here, key + '.html'), 'w', encoding='utf-8').write(PAGE.format(site=SITE, key=key, by=html.escape(by + ', from ' + tongue)))
with ThreadPoolExecutor(5) as pool: list(pool.map(shoot, [k for k, *_ in poems] + ['site']))
print(len(poems), 'poems done')
