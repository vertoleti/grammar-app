#!/usr/bin/env python3
"""Run the data checks and every browser test, and say clearly what failed.

    python3 tools/run_tests.py              # everything
    python3 tools/run_tests.py de course    # only tests whose name contains "de" or "course"
    python3 tools/run_tests.py --data       # only the data checks (fast, no browser)
    python3 tools/run_tests.py -j 2         # two browser tests at a time (default 4)

A local server for the site is started on port 8765 if none is running. A test fails when it exits with an
error, prints a line starting with ✗, or prints a non-empty list of page errors ("errors [...]").
Logs of failed tests are kept in tools/test-logs/.
"""
import os, re, socket, subprocess, sys, time, threading
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools')
LOGS = os.path.join(TOOLS, 'test-logs')
PORT = 8765
TIMEOUT = 900

DATA = [['node', 'tools/validate.js'], ['node', 'tools/validate_de.js'], ['node', 'tools/check_vom.js'], ['node', 'tools/validate_all.js']]
# a non-empty list after "errors" (also "page errors:", "extra page errors:", "desktop errors")
ERR = re.compile(r'errors:?\s*\[(.+)\]\s*$')


def bad_lines(out):
    bad = []
    for line in out.splitlines():
        s = line.strip()
        if s.startswith('✗') or s.startswith('FAILED') or s.startswith('Traceback'):
            bad.append(s)
        else:
            m = ERR.search(s)
            if m and m.group(1).strip():
                bad.append(s)
    return bad


def server_up():
    with socket.socket() as s:
        s.settimeout(0.5)
        return s.connect_ex(('127.0.0.1', PORT)) == 0


def run(cmd, timeout=TIMEOUT):
    t0 = time.time()
    env = dict(os.environ, PYTHONPATH=TOOLS + os.pathsep + os.environ.get('PYTHONPATH', ''), PYTHONUNBUFFERED='1')
    try:
        p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=timeout, env=env)
        out, code = p.stdout + p.stderr, p.returncode
    except subprocess.TimeoutExpired as e:
        out, code = (e.stdout or b'').decode(errors='replace') if isinstance(e.stdout, bytes) else (e.stdout or ''), 'timeout'
    bad = bad_lines(out)
    ok = code == 0 and not bad
    return ok, code, bad, out, time.time() - t0


def main(argv):
    jobs, only_data, pats = 4, False, []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == '-j': jobs = int(argv[i + 1]); i += 1
        elif a == '--data': only_data = True
        else: pats.append(a)
        i += 1
    failed = []
    print('Data checks')
    for cmd in DATA:
        if not os.path.exists(os.path.join(ROOT, cmd[1])): continue
        ok, code, bad, out, dt = run(cmd, 300)
        print(f"  {'✓' if ok else '✗'} {cmd[1]:28s} {dt:5.1f}s" + ('' if ok else f'  (exit {code})'))
        if not ok:
            failed.append(cmd[1]); print('    ' + '\n    '.join(out.strip().splitlines()[-15:]))
    if only_data:
        return finish(failed)

    tests = sorted(f for f in os.listdir(TOOLS) if f.startswith('test_') and f.endswith('.py'))
    if pats: tests = [t for t in tests if any(p in t for p in pats)]
    srv = None
    if not server_up():
        srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(50):
            if server_up(): break
            time.sleep(0.1)
    os.makedirs(LOGS, exist_ok=True)
    print(f'Browser tests ({len(tests)}, {jobs} at a time)')
    lock = threading.Lock()

    def one(t):
        ok, code, bad, out, dt = run([sys.executable, os.path.join('tools', t)])
        with lock:
            print(f"  {'✓' if ok else '✗'} {t:28s} {dt:5.1f}s" + ('' if ok else f'  (exit {code})'), flush=True)
            if not ok:
                failed.append(t)
                with open(os.path.join(LOGS, t + '.log'), 'w') as f: f.write(out)
                for b in [x for x in bad if not x.startswith('Traceback')][:8]: print('      ' + b[:240])
                if 'Traceback' in out or not bad:   # the end of the error says what went wrong
                    for b in out.strip().splitlines()[-6:]: print('      | ' + b[:240])
    try:
        with ThreadPoolExecutor(jobs) as ex: list(ex.map(one, tests))
    finally:
        if srv: srv.terminate()
    return finish(failed)


def finish(failed):
    if failed:
        print(f'\n{len(failed)} failed: ' + ', '.join(failed) + f'\nLogs: {os.path.relpath(LOGS, ROOT)}/')
        return 1
    print('\nEverything passed.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
