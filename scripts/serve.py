"""Serve just the static study site, without exposing project or IDE files."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import argparse

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_FILES = {
    "index.html", "resources.html", "site.css", "site.js",
    "overview.js", "favicon.svg",
    "practice-exam.html", "practice-exam.css", "practice-exam-data.js", "practice-exam-core.js",
    "practice-exam.js",
}


class StudyHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = unquote(urlsplit(self.path).path).lstrip("/") or "index.html"
        if path not in PUBLIC_FILES:
            self.send_error(404)
            return
        super().do_GET()

    def do_HEAD(self):
        path = unquote(urlsplit(self.path).path).lstrip("/") or "index.html"
        if path not in PUBLIC_FILES:
            self.send_error(404)
            return
        super().do_HEAD()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), partial(StudyHandler, directory=str(ROOT)))
    print(f"Study site: http://127.0.0.1:{args.port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
