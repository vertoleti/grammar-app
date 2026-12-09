"""Shared helpers for the browser tests in tools/test_*.py.

    from testkit import check, launch, BASE, done

check(cond, label) prints the label with ✓ or ✗ and remembers failures; done(errors) prints the page
errors and exits with status 1 if any check failed or any page error was seen, so tools/run_tests.py
(and CI) can tell a broken page from a working one.
"""
import os, sys

BASE = os.environ.get('GR_BASE', 'http://localhost:8765/')
FAILED = []


def check(cond, label, got=None):
    mark = '✓' if cond else '✗'
    print(f'{mark} {label}' + ('' if got is None else f' (got: {got!r})'), flush=True)
    if not cond:
        FAILED.append(label)
    return cond


async def launch(p, **kw):
    """Chromium as installed for Playwright; GR_CHROME points at another binary if needed."""
    exe = os.environ.get('GR_CHROME')
    return await p.chromium.launch(**({'executable_path': exe} if exe else {}), args=['--no-sandbox'], **kw)


async def block_fonts(ctx):
    for h in ['https://fonts.googleapis.com/**', 'https://fonts.gstatic.com/**']:
        await ctx.route(h, lambda r: r.fulfill(status=200, body=''))


def done(errors=()):
    errors = list(errors)
    print('errors', errors)
    if errors:
        FAILED.append(f'{len(errors)} page error(s)')
    if FAILED:
        print('FAILED:', '; '.join(FAILED))
        sys.exit(1)
    print('all checks passed')
