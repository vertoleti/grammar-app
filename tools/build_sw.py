"""Writes the offline file list into sw.js (between the FILES markers), so every page and data file is
kept on the device and nothing has to be added by hand.

Each entry is [address, content hash, size in bytes]. The cache is named after a hash of the whole list, so any
change to any file installs a new version by itself; an update copies unchanged files from the old cache and
downloads only the ones whose hash changed. APP in sw.js is only the version label shown on the Me tab.

Run by tools/build.py as the very last step (after topnav.py, which still edits pages)."""
import hashlib, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {'.git', 'tools', 'guide', 'node_modules', '__pycache__'}
SKIP_FILES = {'sw.js', '.gitignore', '.nojekyll'}
SKIP_EXT = ('.md', '.py', '.pyc')


def files():
    out = []
    for d, dirs, fs in os.walk(ROOT):
        rel = os.path.relpath(d, ROOT)
        dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS and not x.startswith('.'))
        for f in sorted(fs):
            if f in SKIP_FILES or f.endswith(SKIP_EXT) or f.startswith('.'):
                continue
            p = f if rel == '.' else rel.replace(os.sep, '/') + '/' + f
            out.append(p)
    return out


def main():
    rows = []
    for p in files():
        data = open(os.path.join(ROOT, p), 'rb').read()
        h = hashlib.sha1(data).hexdigest()[:10]
        # a folder's page is asked for as the folder ("de/course/"); the root page as "./"
        url = './' if p == 'index.html' else p[:-len('index.html')] if p.endswith('/index.html') else p
        rows.append([url, h, len(data)])
    rows.sort(key=lambda r: (r[0] != './', r[0]))
    whole = hashlib.sha1(json.dumps(rows).encode()).hexdigest()[:10]
    body = ('const FILES = [\n' + ',\n'.join(json.dumps(r, ensure_ascii=False) for r in rows) + '\n];\n'
            f"const VERSION = 'grammar-{whole}';\n")
    sw = os.path.join(ROOT, 'sw.js')
    s = open(sw, encoding='utf-8').read()
    s2 = re.sub(r'// FILES START\n.*?// FILES END\n', lambda m: '// FILES START\n' + body + '// FILES END\n', s, flags=re.S)
    if s2 == s and '// FILES START' not in s:
        raise SystemExit('sw.js has no FILES markers')
    open(sw, 'w', encoding='utf-8').write(s2)
    print(f'  {len(rows)} files, {sum(r[2] for r in rows) / 1e6:.1f} MB, cache {whole}')


if __name__ == '__main__':
    main()
