"""Instagram Reels upload for a video folder (Instagram API with Instagram Login + a short ngrok tunnel; no app).

  python instagram.py giris "Sidecutterr"        turn the token from the Meta dashboard into the saved login
  python instagram.py kontrol "Sidecutterr"      which Instagram account the saved login belongs to + posts left today
  python instagram.py dene VIDEO_FOLDER          Instagram downloads and processes the video but it is NOT published
  python instagram.py gonder VIDEO_FOLDER        upload and publish now
  python instagram.py planla VIDEO_FOLDER --at "2026-10-25 18:00"   Windows Task Scheduler runs 'gonder' then
  python instagram.py iptal VIDEO_FOLDER         remove that scheduled task

Why ngrok: with Instagram Login (no Facebook Page needed) Instagram does not take a file, it downloads the video from a
public link. For each upload this script serves only that one video on a random path, opens an ngrok tunnel to it,
and closes both as soon as Instagram has the file. Nothing else on the PC is reachable.
The API has no "publish at" setting, so planla registers a one-time Windows task (the PC must be on then).
Caption: 00_SONUC/instagram.txt if it exists, else baslik.txt + aciklama.txt + etiketler.txt as hashtags.
The result is saved in 00_SONUC/instagram.json (a second 'gonder' refuses to post the same video twice).
Login: the user pastes the dashboard token into _GIZLI_anahtarlar/instagram_token_<kanal>.txt once; 'giris' turns it
into _GIZLI_anahtarlar/<kanal.json instagram.token>. The token lasts 60 days and is refreshed on every use after 24 h.
Tokens are never printed; only 'giris' and the refresh write the login file.
"""
import argparse
import http.server
import json
import secrets
import subprocess
import sys
import threading
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

from ortak import CHANNELS, OUT, SECRETS, channel, video_dir

API = "v26.0"
GRAPH = f"https://graph.instagram.com/{API}"
TR = timezone(timedelta(hours=3))  # Turkey has no DST
CAPTION_MAX, HASHTAG_MAX = 2200, 30
NGROK_API = "http://127.0.0.1:4040/api/tunnels"


def ig_settings(kanal):
    ch = json.loads((CHANNELS / kanal / "kanal.json").read_text(encoding="utf-8"))
    ig = ch.get("instagram") or sys.exit(f'kanal.json of {kanal} has no "instagram" section')
    return ch, ig


def call(method, url, token=None, **kw):
    """Graph call; errors show Meta's message only (never the URL or the token)."""
    headers = kw.pop("headers", {})
    if token:
        headers["Authorization"] = f"Bearer {token}"
    r = requests.request(method, url, headers=headers, timeout=kw.pop("timeout", 60), **kw)
    data = r.json() if r.content else {}
    if r.status_code >= 400 or "error" in data:
        e = data.get("error", {})
        raise RuntimeError(f"Meta error {r.status_code}: {e.get('message', r.text[:200])} "
                           f"(code {e.get('code')}, subcode {e.get('error_subcode')})")
    return data


def save(f, s):
    f.write_text(json.dumps(s, indent=1), encoding="utf-8")


def login(kanal):
    ch, ig = ig_settings(kanal)
    txt = SECRETS / f"instagram_token_{kanal.lower()}.txt"
    if not txt.exists():
        sys.exit(f"Paste the dashboard token into _GIZLI_anahtarlar/{txt.name} first (one line, nothing else).")
    tok = txt.read_text(encoding="utf-8").strip()
    me = call("GET", f"{GRAPH}/me", tok, params={"fields": "user_id,username,account_type"})
    want = (ig.get("hesap") or "").lstrip("@").lower()
    if want and me["username"].lower() != want:
        sys.exit(f"This token is for @{me['username']}, kanal.json expects @{want}.")
    save(SECRETS / ig["token"], {"ig_user_id": me["user_id"], "username": me["username"], "token": tok,
                                 "saved": datetime.now(TR).isoformat(timespec="minutes")})
    print(f"saved login: @{me['username']} ({me.get('account_type')}) for {ch['ad']}")
    print(f"The token file {txt.name} is no longer needed; you can delete it.")


def session(kanal):
    ch, ig = ig_settings(kanal)
    f = SECRETS / ig["token"]
    if not f.exists():
        sys.exit(f'No Instagram login. Run: python instagram.py giris "{kanal}"')
    s = json.loads(f.read_text(encoding="utf-8"))
    want = (ig.get("hesap") or "").lstrip("@").lower()
    if want and s["username"].lower() != want:
        sys.exit(f"Saved login is @{s['username']}, kanal.json expects @{want}. Run giris again.")
    if datetime.now(TR) - datetime.fromisoformat(s["saved"]) > timedelta(hours=24):  # keep the 60 days rolling
        try:
            r = call("GET", "https://graph.instagram.com/refresh_access_token",
                     params={"grant_type": "ig_refresh_token", "access_token": s["token"]})
            s.update(token=r["access_token"], saved=datetime.now(TR).isoformat(timespec="minutes"))
            save(f, s)
        except RuntimeError as e:
            print("token refresh failed (the old token is used):", e)
    return s


def check(kanal):
    s = session(kanal)
    me = call("GET", f"{GRAPH}/me", s["token"], params={"fields": "username,media_count"})
    lim = call("GET", f"{GRAPH}/{s['ig_user_id']}/content_publishing_limit", s["token"],
               params={"fields": "config,quota_usage"}).get("data", [{}])[0]
    total = lim.get("config", {}).get("quota_total", "?")
    print(f"instagram: @{me['username']} | posts: {me.get('media_count')} | "
          f"published via API in last 24 h: {lim.get('quota_usage', '?')}/{total}")


def caption(video):
    o = video / OUT
    rd = lambda n: (o / n).read_text(encoding="utf-8").strip() if (o / n).exists() else ""
    if rd("instagram.txt"):
        text = rd("instagram.txt")
    else:
        title = rd("baslik.txt").splitlines()[0].strip() if rd("baslik.txt") else ""
        tags = [t.strip().lstrip("#").replace(" ", "") for t in rd("etiketler.txt").replace("\n", ",").split(",")]
        tags = [t for t in tags if t][:HASHTAG_MAX]
        text = "\n\n".join(x for x in (title, rd("aciklama.txt")) if x)
        if tags:
            text += "\n\n" + " ".join("#" + t for t in tags)
    if text.count("#") > HASHTAG_MAX:
        sys.exit(f"Caption has more than {HASHTAG_MAX} hashtags (Instagram limit).")
    if len(text) > CAPTION_MAX:
        sys.exit(f"Caption is {len(text)} chars, Instagram allows {CAPTION_MAX}. Shorten instagram.txt / aciklama.txt.")
    return text


class Share:
    """Serve the given files on a random path and expose them through ngrok until closed.
    files: {"video.mp4": Path, "kapak.jpg": Path}; share.urls[name] is each file's public link."""

    def __init__(self, files):
        self.key = secrets.token_urlsafe(24)
        key = self.key
        types = {".mp4": "video/mp4", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}

        class Handler(http.server.BaseHTTPRequestHandler):
            def _send(self, body):
                name = self.path[len(key) + 2:] if self.path.startswith(f"/{key}/") else ""
                if name not in files:
                    self.send_error(404)
                    return
                path = files[name]
                size = path.stat().st_size
                start, end = 0, size - 1
                rng = self.headers.get("Range", "")
                if rng.startswith("bytes="):
                    a, _, b = rng[6:].partition("-")
                    start, end = (int(a), int(b) if b else size - 1) if a else (size - int(b), size - 1)
                self.send_response(206 if rng else 200)
                self.send_header("Content-Type", types.get(path.suffix.lower(), "application/octet-stream"))
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Length", str(end - start + 1))
                if rng:
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                self.end_headers()
                if body:
                    with path.open("rb") as f:
                        f.seek(start)
                        left = end - start + 1
                        while left > 0:
                            chunk = f.read(min(1 << 20, left))
                            if not chunk:
                                break
                            self.wfile.write(chunk)
                            left -= len(chunk)

            def do_GET(self):
                self._send(True)

            def do_HEAD(self):
                self._send(False)

            def log_message(self, *args):
                pass

        self.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.ngrok = subprocess.Popen(["ngrok", "http", str(self.srv.server_port), "--log", "stdout"],
                                      stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                                      creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        self.urls = {}
        for _ in range(30):
            try:
                for t in requests.get(NGROK_API, timeout=2).json().get("tunnels", []):
                    if t["public_url"].startswith("https") and str(self.srv.server_port) in t["config"]["addr"]:
                        self.urls = {n: f"{t['public_url']}/{key}/{n}" for n in files}
            except requests.RequestException:
                pass
            if self.urls or self.ngrok.poll() is not None:
                break
            time.sleep(1)
        if not self.urls:
            self.close()
            raise RuntimeError("ngrok did not start (is another ngrok already running?)")

    def close(self):
        self.ngrok.terminate()
        self.srv.shutdown()


def upload(video, publish, log=print):
    ch = channel(video)
    mp4 = video / OUT / "video.mp4"
    done = video / OUT / "instagram.json"
    if not mp4.exists():
        sys.exit(f"{OUT}/video.mp4 not found")
    if publish and done.exists() and json.loads(done.read_text(encoding="utf-8")).get("media_id"):
        sys.exit(f"Already on Instagram (see {OUT}/instagram.json). Not posting twice.")
    text = caption(video)
    s = session(ch["ad"])
    tok, ig = s["token"], s["ig_user_id"]
    log(f"account : @{s['username']} | video: {mp4.name} ({mp4.stat().st_size / 1e6:.0f} MB) | caption: {len(text)} chars")
    cover = video / OUT / "kapak.jpg"  # Reels cover; Instagram downloads it from the same tunnel
    files = {"video.mp4": mp4, **({"kapak.jpg": cover} if cover.exists() else {})}
    share = Share(files)
    try:
        log(f"ngrok tunnel open, Instagram is downloading the video{' and the cover' if cover.exists() else ''}...")
        body = {"media_type": "REELS", "video_url": share.urls["video.mp4"], "caption": text, "share_to_feed": True}
        if cover.exists():
            body["cover_url"] = share.urls["kapak.jpg"]
        c = call("POST", f"{GRAPH}/{ig}/media", tok, json=body)
        for _ in range(60):  # up to ~10 minutes
            st = call("GET", f"{GRAPH}/{c['id']}", tok, params={"fields": "status_code,status"})
            if st.get("status_code") == "FINISHED":
                break
            if st.get("status_code") in ("ERROR", "EXPIRED"):
                raise RuntimeError(f"Instagram could not process the video: {st.get('status')}")
            time.sleep(10)
        else:
            raise RuntimeError("Processing took longer than 10 minutes; nothing was published.")
    finally:
        share.close()
        log("ngrok tunnel closed")
    if not publish:
        log("test OK: processed, NOT published (the upload expires by itself within 24 h)")
        return
    m = call("POST", f"{GRAPH}/{ig}/media_publish", tok, json={"creation_id": c["id"]})
    link = call("GET", f"{GRAPH}/{m['id']}", tok, params={"fields": "permalink"}).get("permalink")
    done.write_text(json.dumps({"media_id": m["id"], "url": link, "account": s["username"],
                                "published": datetime.now(TR).isoformat(timespec="minutes")}, indent=1),
                    encoding="utf-8")
    log(f"published: {link}")


def task_name(video):
    return "Instagram " + video.name


def schedule(video, at):
    when = datetime.strptime(at, "%Y-%m-%d %H:%M").replace(tzinfo=TR)
    if when <= datetime.now(TR) + timedelta(minutes=5):
        sys.exit("--at must be at least 5 minutes in the future.")
    caption(video)  # fail now, not at posting time
    s = session(channel(video)["ad"])
    local = when.astimezone().replace(tzinfo=None)  # the task runs on this PC's clock
    py = Path(sys.executable).with_name("pythonw.exe")
    py = py if py.exists() else Path(sys.executable)
    ps = (f"$a = New-ScheduledTaskAction -Execute '{py}' -Argument '\"{Path(__file__).resolve()}\" gonder \"{video}\" --log' "
          f"-WorkingDirectory '{Path(__file__).resolve().parent}'; "
          f"$t = New-ScheduledTaskTrigger -Once -At ([datetime]'{local:%Y-%m-%dT%H:%M:%S}'); "
          "$s = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries; "
          f"Register-ScheduledTask -TaskName '{task_name(video)}' -Action $a -Trigger $t -Settings $s -Force | Out-Null")
    r = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True)
    if r.returncode:
        sys.exit("Task Scheduler error: " + r.stderr.strip()[:300])
    print(f"scheduled: @{s['username']} at {at} (Turkey time) | task '{task_name(video)}'")
    print("The PC must be on (or it posts as soon as it is turned on). Log: 00_SONUC/instagram_log.txt")


def unschedule(video):
    r = subprocess.run(["powershell", "-NoProfile", "-Command",
                        f"Unregister-ScheduledTask -TaskName '{task_name(video)}' -Confirm:$false"],
                       capture_output=True, text=True, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))  # no flashing window
    print("removed" if r.returncode == 0 else "no such task")


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    for name in ("giris", "kontrol"):
        sub.add_parser(name).add_argument("kanal")
    for name in ("dene", "gonder", "iptal"):
        s = sub.add_parser(name)
        s.add_argument("video")
        s.add_argument("--log", action="store_true", help="write output to 00_SONUC/instagram_log.txt (scheduled run)")
    pl = sub.add_parser("planla")
    pl.add_argument("video")
    pl.add_argument("--at", required=True, help='Turkey time, "YYYY-MM-DD HH:MM"')
    a = p.parse_args()
    if a.cmd == "giris":
        login(a.kanal)
    elif a.cmd == "kontrol":
        check(a.kanal)
    elif a.cmd == "planla":
        schedule(video_dir(a.video), a.at)
    elif a.cmd == "iptal":
        unschedule(video_dir(a.video))
    else:
        video = video_dir(a.video)
        log = print
        if a.log:
            f = video / OUT / "instagram_log.txt"
            log = lambda m: f.open("a", encoding="utf-8").write(f"{datetime.now(TR):%Y-%m-%d %H:%M} {m}\n")
        try:
            upload(video, a.cmd == "gonder", log)
        except (RuntimeError, requests.RequestException, SystemExit) as e:
            log(f"FAILED: {e}")
            raise
        if a.log and a.cmd == "gonder":
            unschedule(video)


if __name__ == "__main__":
    main()
