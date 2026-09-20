"""Server cuc bo cho That Tuyet Bang.

Dung cai nay thay cho `python -m http.server`: ban mac dinh khong gui header
cache nao, Chrome tu giu lai index.html rat lau va sua file xong mo lai van ra
ban cu. Tat cache han cho khoi phai Ctrl+Shift+R moi lan.
"""
import http.server, socketserver

PORT = 8777


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("0.0.0.0", PORT), NoCache) as httpd:
    print(f"That Tuyet Bang: http://localhost:{PORT}/index.html")
    httpd.serve_forever()
