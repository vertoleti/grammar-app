"""Russian lives in ru/, like every other language, but several Russian page templates are still written as if the
pages sat one folder below the site root (they are shared as text with the other languages' build scripts).
deepen() fixes a page's links to the site-wide files when it is written into ru/<folder>/; deepen_home() does the
same for the Russian home page, ru/index.html."""
import re

# things that live at the site root, not in a language folder
ROOT_ITEMS = ['shared/', 'icons/', 'manifest.webmanifest', 'profile/', 'sw.js', 'en/',
              'de/', 'tr/', 'vi/', 'it/', 'fr/', 'uk/', 'fi/', 'es/', 'he/', 'ar/']
_ALT = '|'.join(re.escape(x) for x in ROOT_ITEMS)
_ONE_UP = re.compile(r'''(["'(])\.\./(?=(?:%s))''' % _ALT)          # "../shared/…  → "../../shared/…
_HERE = re.compile(r'''((?:src|href)=["'])(?=(?:%s))''' % _ALT)     # src="shared/…  → src="../shared/…


def deepen(html):
    """A page written for <folder>/index.html, now at ru/<folder>/index.html."""
    html = _ONE_UP.sub(r'\1../../', html)
    return html.replace("{scope:'../'}", "{scope:'../../'}")


def deepen_home(html):
    """The Russian home page, written for index.html at the root, now at ru/index.html."""
    html = _HERE.sub(r'\1../', html)
    html = re.sub(r"register\((['\"])sw\.js\1", r"register(\1../sw.js\1", html)
    return re.sub(r"scope:\s*(['\"])\./\1", r"scope:\1../\1", html)
