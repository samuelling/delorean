# Test server. /demo.html and /news.html are the fixtures; /csp* and /strict* serve the demo page
# behind a Content-Security-Policy; /login is a page with a password field.
import http.server, sys
ROOT = sys.argv[1]
LOGIN = b"<!doctype html><title>Sign in</title><h1>Sign in</h1><form><input type=text name=u><input type=password name=p><button>Go</button></form>"
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        p = self.path
        if p.startswith('/login'): body = LOGIN
        elif p.startswith('/news'): body = open(ROOT + '/tools/test/news.html', 'rb').read()
        else: body = open(ROOT + '/demo.html', 'rb').read()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        if p.startswith('/csp'): self.send_header('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'none'")
        if p.startswith('/strict'): self.send_header('Content-Security-Policy', "default-src 'none'")
        self.end_headers(); self.wfile.write(body)
http.server.ThreadingHTTPServer(('127.0.0.1', 8765), H).serve_forever()
