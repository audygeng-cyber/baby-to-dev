"""D004 educational fixture. Loopback only, no secrets, not production."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json

HOST, PORT = "127.0.0.1", 8765
FIXTURE = {"id": "DEMO-1", "text": "ข้อความสมมติสำหรับฝึกเท่านั้น", "fixture": True}
HTML = """<!doctype html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>D004 HTTP lab</title></head><body>
<h1>D004 — HTTP Lab</h1><p>ข้อมูลสมมติ ไม่ใช่ OCS หรือ Deka</p>
<button id="load">โหลดข้อมูลตัวอย่าง</button><pre id="result" role="status">รอโหลด</pre>
<script>
document.getElementById('load').addEventListener('click', async () => {
  const result = document.getElementById('result');
  try {
    const response = await fetch('/api/document', {cache:'no-store'});
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    result.textContent = data.text + '\\nfixture=' + data.fixture;
  } catch (error) { result.textContent = 'Error: ' + error.message; }
});
</script></body></html>"""

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/":
            status, mime, body = 200, "text/html; charset=utf-8", HTML
        elif self.path == "/api/document":
            status, mime, body = 200, "application/json; charset=utf-8", json.dumps(FIXTURE, ensure_ascii=False)
        elif self.path == "/api/error":
            status, mime, body = 500, "application/json; charset=utf-8", json.dumps({"error": "intentional fixture error", "fixture": True})
        else:
            status, mime, body = 404, "text/plain; charset=utf-8", "Not found"
        payload = body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(payload)

if __name__ == "__main__":
    try:
        with ThreadingHTTPServer((HOST, PORT), Handler) as httpd:
            print("Open http://127.0.0.1:8765/ (Ctrl+C to stop)", flush=True)
            try:
                httpd.serve_forever()
            except KeyboardInterrupt:
                pass
    except OSError as exc:
        raise SystemExit(f"Cannot start local lab: {exc}. Stop; do not kill another process.")
