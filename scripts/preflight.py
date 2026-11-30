"""Pre-flight for every Research and Create pass (Srini, 2026-11-30: "whatever needs to happen to get the ideas
through needs to pass and work properly, or we fix it").

usage: python3 scripts/preflight.py [--out runlog/<today>/preflight-p<N>.json]

Checks what a pass needs, in one go, before any work starts:
  required  - the experience grader model (Gates 2 and 3), ElevenLabs (voice), the YouTube Data API key (research)
  sources   - the sites study papers live on; a blocked one means Research cannot check a study's numbers
Prints one JSON line and exits 1 if anything required failed. Blocked source sites don't fail the pass: Research marks
the affected study rows `blocked-source` (never gate1-fail) and the note to Srini names the hosts to allow.
"""
import json, os, subprocess, sys, urllib.error, urllib.request

SOURCE_HOSTS = [
    'www.nber.org', 'papers.ssrn.com', 'www.russellsage.org', 'econpapers.repec.org', 'ideas.repec.org',
    'www.federalreserve.gov', 'www.consumerfinance.gov', 'pubsonline.informs.org', 'academic.oup.com',
    'www.sciencedirect.com', 'onlinelibrary.wiley.com', 'journals.sagepub.com', 'www.aeaweb.org', 'doi.org',
    'www.povertyactionlab.org', 'www.hbs.edu', 'faculty.wharton.upenn.edu', 'anderson-review.ucla.edu',
    'static1.squarespace.com', 'osf.io', 'arxiv.org',
]


def reachable(url, headers=None, timeout=15):
    req = urllib.request.Request(url, method='GET', headers={'User-Agent': 'Mozilla/5.0', **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return True, r.status
    except urllib.error.HTTPError as e:  # the host answered: it is reachable, even with 401/403/404
        return e.code < 500 or e.code in (502, 503), e.code
    except Exception as e:
        return False, str(e)[:120]


def main():
    out: dict = {"required": {}, "sources": {}}
    g = subprocess.run([sys.executable, 'research/experience-grader/gate.py', 'ping'], capture_output=True, text=True,
                       timeout=180)
    out['required']['grader_model'] = {'ok': g.returncode == 0, 'detail': (g.stdout or g.stderr).strip()[:200]}
    k = os.environ.get('ELEVENLABS_API_KEY', '')
    ok, d = reachable('https://api.elevenlabs.io/v1/models', {'xi-api-key': k}) if k else (False, 'ELEVENLABS_API_KEY not set')
    out['required']['elevenlabs'] = {'ok': ok and d == 200, 'detail': d}
    y = os.environ.get('YOUTUBE_API_KEY', '')
    out['required']['youtube_api_key'] = {'ok': bool(y), 'detail': 'set' if y else 'YOUTUBE_API_KEY not set'}
    for h in SOURCE_HOSTS:
        ok, d = reachable(f'https://{h}/')
        out['sources'][h] = ok
    out['blocked_sources'] = [h for h, ok in out['sources'].items() if not ok]
    out['ok'] = all(v['ok'] for v in out['required'].values())
    s = json.dumps(out)
    if '--out' in sys.argv:
        p = sys.argv[sys.argv.index('--out') + 1]
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w').write(json.dumps(out, indent=1))
    print(s)
    sys.exit(0 if out['ok'] else 1)


if __name__ == '__main__':
    main()
