# Test server: demo.html as-is, plus /csp.html = the same page behind a strict Content-Security-Policy
import http.server, sys
ROOT = sys.argv[1]
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        body = open(ROOT + '/demo.html', 'rb').read()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        if self.path.startswith('/csp'):
            self.send_header('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'none'")
        if self.path.startswith('/strict'):
            self.send_header('Content-Security-Policy', "default-src 'none'")
        self.end_headers(); self.wfile.write(body)
http.server.HTTPServer(('127.0.0.1', 8765), H).serve_forever()
