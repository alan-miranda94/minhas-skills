#!/usr/bin/env python3
"""Baixa reels, vídeos, fotos e carrosséis do Instagram.

Reimplementa em Python (só biblioteca padrão) a cadeia de estratégias do
serviço Instagram do cobalt (github.com/imputnet/cobalt,
api/src/processing/services/instagram.js), na mesma ordem:

  1. oembed -> media_id -> API mobile /api/v1/media/{id}/info/ (anônimo, depois cookie)
  2. página embed/captioned (anônimo, depois cookie)
  3. GraphQL web com doc_id PolarisPostActionLoadPostQueryQuery (anônimo, depois cookie)
  4. (opcional) uma instância própria do cobalt (--cobalt)
  5. (opcional) yt-dlp como último recurso (--ytdlp)

Uso:
  python ig_download.py "https://www.instagram.com/reel/XXXX/" -o downloads
  python ig_download.py URL --cookies cookies.txt         # Netscape cookies.txt
  python ig_download.py URL --json                        # só mostra as URLs, não baixa
  python ig_download.py URL --cobalt http://localhost:9000 [--api-key KEY]
"""
from __future__ import annotations

import argparse
import gzip
import http.cookiejar
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

# Valores copiados do cobalt (podem envelhecer: o Instagram troca doc_id e app id).
APP_ID = "936619743392459"
GQL_DOC_ID = "8845758582119845"
GQL_FRIENDLY = "PolarisPostActionLoadPostQueryQuery"
BROWSER_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
MOBILE_UA = (
    "Instagram 275.0.0.27.98 Android (33/13; 280dpi; 720x1423; Xiaomi; "
    "Redmi 7; onclite; qcom; en_US; 458229237)"
)
COMMON_HEADERS = {
    "user-agent": BROWSER_UA,
    "x-ig-app-id": APP_ID,
    "sec-gpc": "1",
    "sec-fetch-site": "same-origin",
    "accept-language": "en-US,en;q=0.9",
}
MOBILE_HEADERS = {
    "user-agent": MOBILE_UA,
    "x-ig-app-locale": "en_US",
    "x-ig-device-locale": "en_US",
    "x-ig-mapped-locale": "en_US",
    "x-fb-http-engine": "Liger",
    "x-fb-client-ip": "True",
    "x-fb-server-cluster": "True",
    "accept-language": "en-US",
}
EMBED_HEADERS = {
    "user-agent": BROWSER_UA,
    "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "accept-language": "en-US,en;q=0.9",
    "sec-fetch-dest": "document",
    "sec-fetch-mode": "navigate",
    "sec-fetch-site": "none",
}

SHORTCODE_RE = re.compile(
    r"instagram\.com/(?:[\w.]+/)?(?:p|reel|reels|tv)/([A-Za-z0-9_-]+)"
)
SHARE_RE = re.compile(r"instagram\.com/share/(?:p/|reel/)?([A-Za-z0-9_-]+)")


def log(msg: str) -> None:
    print(f"[ig] {msg}", file=sys.stderr)


class Session:
    def __init__(self, cookie_file: str | None, cookie_header: str | None):
        self.jar = http.cookiejar.MozillaCookieJar()
        if cookie_file:
            self.jar.load(cookie_file, ignore_discard=True, ignore_expires=True)
        self.cookie_header = cookie_header
        self.has_cookie = bool(cookie_file or cookie_header)
        self.anon = urllib.request.build_opener()
        self.auth = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(self.jar)
        )

    def request(self, url, headers=None, data=None, use_cookie=False, method=None):
        h = dict(headers or {})
        h.setdefault("accept-encoding", "gzip")
        if use_cookie and self.cookie_header:
            h["cookie"] = self.cookie_header
        req = urllib.request.Request(url, data=data, headers=h, method=method)
        opener = self.auth if use_cookie else self.anon
        with opener.open(req, timeout=30) as resp:
            body = resp.read()
            if resp.headers.get("content-encoding") == "gzip":
                body = gzip.decompress(body)
            return resp.geturl(), body.decode("utf-8", "replace")

    def json(self, url, headers=None, data=None, use_cookie=False):
        try:
            _, text = self.request(url, headers, data, use_cookie)
            return json.loads(text)
        except (urllib.error.URLError, json.JSONDecodeError, TimeoutError) as e:
            log(f"  falhou: {type(e).__name__}: {e}")
            return None

    def csrf(self) -> str | None:
        for c in self.jar:
            if c.name == "csrftoken":
                return c.value
        if self.cookie_header:
            m = re.search(r"csrftoken=([^;]+)", self.cookie_header)
            if m:
                return m.group(1)
        return None


# ---------------------------------------------------------------- resolução

def resolve_shortcode(s: Session, url: str) -> str:
    m = SHARE_RE.search(url)
    if m:
        # Como no cobalt: com UA de curl o Instagram responde com redirect, não HTML.
        log("link de compartilhamento: resolvendo redirect")
        final, _ = s.request(
            f"https://www.instagram.com/share/{m.group(1)}/",
            {"user-agent": "curl/7.88.1"},
        )
        url = final
    m = SHORTCODE_RE.search(url)
    if not m:
        sys.exit("URL não reconhecida. Aceito /p/, /reel/, /reels/, /tv/ e /share/. "
                 "Stories exigem login: use --ytdlp com cookies.")
    return m.group(1)


# ---------------------------------------------------------------- estratégias

def get_media_id(s: Session, code: str) -> str | None:
    q = urllib.parse.quote(f"https://www.instagram.com/p/{code}/", safe="")
    url = f"https://i.instagram.com/api/v1/oembed/?url={q}"
    for use_cookie in (False, True) if s.has_cookie else (False,):
        data = s.json(url, MOBILE_HEADERS, use_cookie=use_cookie)
        if data and data.get("media_id"):
            return str(data["media_id"])
    return None


def try_mobile_api(s: Session, code: str):
    media_id = get_media_id(s, code)
    if not media_id:
        log("  oembed sem media_id")
        return None
    url = f"https://i.instagram.com/api/v1/media/{media_id}/info/"
    for use_cookie in (False, True) if s.has_cookie else (False,):
        log(f"  API mobile ({'cookie' if use_cookie else 'anônimo'})")
        data = s.json(url, MOBILE_HEADERS, use_cookie=use_cookie)
        items = (data or {}).get("items") or []
        if items:
            return extract_new(items[0], code)
    return None


def try_embed(s: Session, code: str):
    url = f"https://www.instagram.com/p/{code}/embed/captioned/"
    for use_cookie in (False, True) if s.has_cookie else (False,):
        log(f"  página embed ({'cookie' if use_cookie else 'anônimo'})")
        try:
            _, html = s.request(url, EMBED_HEADERS, use_cookie=use_cookie)
            m = re.search(r'"init",\[\],\[(.*?)\]\],', html)
            if not m:
                continue
            embed = json.loads(m.group(1))
            ctx = embed.get("contextJSON")
            ctx = json.loads(ctx) if isinstance(ctx, str) else ctx
            media = ((ctx or {}).get("gql_data") or {})
            media = media.get("shortcode_media") or media.get("xdt_shortcode_media")
            if media:
                return extract_old(media, code)
        except (urllib.error.URLError, json.JSONDecodeError, TimeoutError) as e:
            log(f"  falhou: {type(e).__name__}: {e}")
    return None


def try_graphql(s: Session, code: str):
    for use_cookie in (False, True) if s.has_cookie else (False,):
        log(f"  GraphQL web ({'cookie' if use_cookie else 'anônimo'})")
        try:
            _, html = s.request(
                f"https://www.instagram.com/p/{code}/", EMBED_HEADERS, use_cookie=use_cookie
            )
        except urllib.error.URLError as e:
            log(f"  falhou ao abrir a página: {e}")
            continue
        lsd = re.search(r'"LSD",\[\],\{"token":"([^"]+)"', html)
        csrf = re.search(r'"csrf_token":"([^"]+)"', html)
        lsd = lsd.group(1) if lsd else "AVqbxe3J_YA"
        csrf = csrf.group(1) if csrf else (s.csrf() or "")
        variables = json.dumps({
            "shortcode": code,
            "fetch_tagged_user_count": None,
            "hoisted_comment_id": None,
            "hoisted_reply_id": None,
        })
        form = urllib.parse.urlencode({
            "av": "0", "__d": "www", "__user": "0", "__a": "1", "__comet_req": "7",
            "lsd": lsd, "fb_api_caller_class": "RelayModern",
            "fb_api_req_friendly_name": GQL_FRIENDLY, "variables": variables,
            "server_timestamps": "true", "doc_id": GQL_DOC_ID,
        }).encode()
        headers = {
            **COMMON_HEADERS,
            "content-type": "application/x-www-form-urlencoded",
            "x-fb-friendly-name": GQL_FRIENDLY,
            "x-fb-lsd": lsd,
            "x-csrftoken": csrf,
            "x-asbd-id": "129477",
            "origin": "https://www.instagram.com",
            "referer": f"https://www.instagram.com/p/{code}/",
        }
        data = s.json("https://www.instagram.com/graphql/query", headers, form, use_cookie)
        media = ((data or {}).get("data") or {}).get("xdt_shortcode_media")
        if media:
            return extract_old(media, code)
    return None


def try_cobalt(base: str, api_key: str | None, url: str):
    """Instância própria do cobalt (docker ghcr.io/imputnet/cobalt:11)."""
    log(f"  cobalt em {base}")
    headers = {"accept": "application/json", "content-type": "application/json",
               "user-agent": BROWSER_UA}
    if api_key:
        headers["authorization"] = f"Api-Key {api_key}"
    body = json.dumps({"url": url, "videoQuality": "max", "filenameStyle": "basic"}).encode()
    req = urllib.request.Request(base.rstrip("/") + "/", data=body, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read())
    except urllib.error.HTTPError as e:
        data = json.loads(e.read() or b"{}")
    except (urllib.error.URLError, json.JSONDecodeError) as e:
        log(f"  cobalt indisponível: {e}")
        return None
    st = data.get("status")
    if st in ("tunnel", "redirect"):
        return [{"type": "video" if data["filename"].endswith(".mp4") else "photo",
                 "url": data["url"], "filename": data["filename"]}]
    if st == "picker":
        return [{"type": p["type"], "url": p["url"],
                 "filename": f"cobalt_{i + 1}.{'mp4' if p['type'] == 'video' else 'jpg'}"}
                for i, p in enumerate(data["picker"])]
    log(f"  cobalt respondeu {st}: {data.get('error')}")
    return None


# ---------------------------------------------------------------- extração

def _best_video(versions):
    return max(versions, key=lambda v: v.get("width", 0) * v.get("height", 0))["url"]


def extract_new(item, code):
    """Formato da API mobile (equivale a extractNewPost do cobalt)."""
    out = []
    carousel = item.get("carousel_media")
    nodes = carousel if carousel else [item]
    for i, node in enumerate(nodes):
        suffix = f"_{i + 1}" if carousel else ""
        if node.get("video_versions"):
            out.append({"type": "video", "url": _best_video(node["video_versions"]),
                        "filename": f"instagram_{code}{suffix}.mp4"})
        elif node.get("image_versions2"):
            out.append({"type": "photo",
                        "url": node["image_versions2"]["candidates"][0]["url"],
                        "filename": f"instagram_{code}{suffix}.jpg"})
    return out or None


def extract_old(media, code):
    """Formato GraphQL/embed (equivale a extractOldPost do cobalt)."""
    out = []
    edges = (media.get("edge_sidecar_to_children") or {}).get("edges")
    nodes = [e["node"] for e in edges] if edges else [media]
    for i, node in enumerate(nodes):
        suffix = f"_{i + 1}" if edges else ""
        if node.get("is_video") and node.get("video_url"):
            out.append({"type": "video", "url": node["video_url"],
                        "filename": f"instagram_{code}{suffix}.mp4"})
        elif node.get("display_url"):
            out.append({"type": "photo", "url": node["display_url"],
                        "filename": f"instagram_{code}{suffix}.jpg"})
    return out or None


# ---------------------------------------------------------------- download

def download(items, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for it in items:
        path = os.path.join(out_dir, it["filename"])
        req = urllib.request.Request(it["url"], headers={"user-agent": BROWSER_UA})
        with urllib.request.urlopen(req, timeout=120) as resp, open(path, "wb") as f:
            shutil.copyfileobj(resp, f)
        paths.append(os.path.abspath(path))
        log(f"salvo: {path} ({os.path.getsize(path) / 1e6:.1f} MB)")
    return paths


def run_ytdlp(url, out_dir, cookie_file, browser):
    exe = shutil.which("yt-dlp")
    if not exe:
        log("  yt-dlp não encontrado")
        return None
    cmd = [exe, "-P", out_dir, "-o", "instagram_%(id)s_%(autonumber)s.%(ext)s",
           "--print", "after_move:filepath", url]
    if cookie_file:
        cmd[1:1] = ["--cookies", cookie_file]
    elif browser:
        cmd[1:1] = ["--cookies-from-browser", browser]
    log("  yt-dlp: " + " ".join(cmd))
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        log(r.stderr.strip()[-800:])
        return None
    return [p for p in r.stdout.splitlines() if p.strip()]


def main():
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8")
        except AttributeError:
            pass
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("-o", "--out", default="downloads", help="pasta de saída")
    ap.add_argument("--cookies", help="cookies.txt (formato Netscape) da conta do Instagram")
    ap.add_argument("--cookie-header", help='string "sessionid=...; csrftoken=..."')
    ap.add_argument("--json", action="store_true", help="só imprime as mídias, sem baixar")
    ap.add_argument("--only", choices=["video", "photo"], help="filtra o tipo de mídia")
    ap.add_argument("--cobalt", help="URL de uma instância própria do cobalt")
    ap.add_argument("--api-key", help="Api-Key da instância cobalt, se exigida")
    ap.add_argument("--ytdlp", action="store_true", help="usar yt-dlp se tudo falhar")
    ap.add_argument("--browser", help="navegador p/ cookies no yt-dlp (chrome, edge, firefox)")
    ap.add_argument("--strategy", choices=["mobile", "embed", "graphql"],
                    help="testa só uma estratégia (diagnóstico)")
    a = ap.parse_args()

    s = Session(a.cookies, a.cookie_header)
    code = resolve_shortcode(s, a.url)
    log(f"shortcode: {code}")

    items = None
    chain = (("mobile", try_mobile_api), ("embed", try_embed), ("graphql", try_graphql))
    for name, fn in chain:
        if a.strategy and name != a.strategy:
            continue
        log(f"estratégia {name}")
        items = fn(s, code)
        if items:
            log(f"  ok via {name}: {len(items)} mídia(s)")
            break
    if not items and a.cobalt:
        items = try_cobalt(a.cobalt, a.api_key, f"https://www.instagram.com/p/{code}/")

    if items and a.only:
        items = [i for i in items if i["type"] == a.only] or None

    if items:
        if a.json:
            print(json.dumps(items, indent=2, ensure_ascii=False))
            return
        for p in download(items, a.out):
            print(p)
        return

    if a.ytdlp and not a.json:
        paths = run_ytdlp(a.url, a.out, a.cookies, a.browser)
        if paths:
            print("\n".join(paths))
            return

    sys.exit("Nenhuma estratégia funcionou. Post privado, com restrição de idade, "
             "removido ou o Instagram bloqueou o IP. Tente --cookies, --ytdlp --browser "
             "chrome ou --cobalt.")


if __name__ == "__main__":
    main()
