"""Temporary probe (match planner part 1). Reads the URLs of pages.tsv and posts
each page's text as PR comments. Removed before merge.
pages.tsv: 'ROBOTS <host>' = robots.txt only; '<url>' = one page, read only if
robots.txt allows it for this agent and for Anthropic's agents."""
import os, sys, time, json, re, html, urllib.request, urllib.parse, urllib.robotparser

UA = "FootballPlannerBot/1.0 (https://github.com/AlexGrozavul/Football)"
AGENTS = [UA, "FootballPlannerBot", "ClaudeBot", "anthropic-ai", "Claude-Web", "Claude-User", "Claude-SearchBot"]
TOKEN, PR, REPO = os.environ["GITHUB_TOKEN"], os.environ["PR"], os.environ["REPO"]
LABEL = os.environ.get("RUN_LABEL") or "run"
LIMIT, PAGE_MAX = 59000, 40000
parts, robots, last = [], {}, [0.0]

def wait():
    d = time.time() - last[0]
    if d < 4: time.sleep(4 - d)
    last[0] = time.time()

def post(body):
    req = urllib.request.Request(f"https://api.github.com/repos/{REPO}/issues/{PR}/comments",
        data=json.dumps({"body": body}).encode(), method="POST",
        headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json"})
    for i in range(4):
        try:
            urllib.request.urlopen(req, timeout=60).read(); time.sleep(2); return
        except Exception as e:
            print("post failed", e); time.sleep(15 * (i + 1))

def fetch(url):
    wait()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        r = urllib.request.urlopen(req, timeout=40)
        return r.status, r.geturl(), r.headers.get("Content-Type", ""), r.read()
    except urllib.error.HTTPError as e:
        return e.code, url, "", b""
    except Exception as e:
        return None, url, "", str(e).encode()

def robots_ok(url):
    p = urllib.parse.urlsplit(url)
    if p.netloc not in robots:
        st, fu, ct, body = fetch(f"{p.scheme}://{p.netloc}/robots.txt")
        txt = body.decode("utf-8", "replace")
        parts.append(f"\n===== ROBOTS {p.netloc} status={st} final={fu}\n{txt[:6000]}")
        rp = urllib.robotparser.RobotFileParser()
        rp.parse(txt.splitlines() if st == 200 else [])
        robots[p.netloc] = rp
    rp = robots[p.netloc]
    return all(rp.can_fetch(a, url) for a in AGENTS)

def text_of(raw):
    s = raw.decode("utf-8", "replace")
    links = sorted(set(re.findall(r'href="([^"#]+)"', s)))
    s = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?i)<(br|/p|/div|/tr|/li|/h[1-6]|/table|/pre)[^>]*>", "\n", s)
    s = re.sub(r"(?i)</t[dh]>", " | ", s)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = "\n".join(re.sub(r"[ \t]+", " ", l).strip() for l in s.splitlines())
    return re.sub(r"\n{3,}", "\n\n", s), links

def page(url):
    if not robots_ok(url):
        parts.append(f"\n===== STOPPED {url}: robots.txt disallows"); return
    st, fu, ct, body = fetch(url)
    head = f"\n===== PAGE {url} status={st} final={fu} type={ct} bytes={len(body)}"
    if st != 200:
        parts.append(head + "\n" + body[:500].decode("utf-8", "replace")); return
    if "json" in ct:
        try:
            d = json.loads(body)
            sch = (d.get("components") or {}).get("schemas") or d.get("definitions") or {}
            keep = {k: v for k, v in sch.items() if re.search(r"match|goal|group|league", k, re.I)}
            parts.append(head + "\npaths: " + ", ".join(list((d.get("paths") or {}).keys())[:80]) +
                         "\nschemas: " + json.dumps(keep)[:PAGE_MAX]); return
        except Exception as e:
            parts.append(head + f"\nnot JSON: {e}")
    txt, links = text_of(body)
    parts.append(head + f" textlen={len(txt)}\n{txt[:PAGE_MAX]}\nLINKS: " + " ".join(links[:150]))

for line in open(sys.argv[1], encoding="utf-8"):
    line = line.strip()
    if not line or line.startswith("#"): continue
    if line.startswith("ROBOTS "):
        robots_ok("https://" + line.split()[1] + "/")
    else:
        page(line)

blob, n = "\n".join(parts), 0
while blob:
    chunk, blob = blob[:LIMIT], blob[LIMIT:]
    n += 1
    post(f"<!-- probe {LABEL} part {n} -->\n```text\n{chunk.replace('```', chr(39) * 3)}\n```")
print("posted", n)
