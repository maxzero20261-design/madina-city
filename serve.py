#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""سيرفر معاينة بسيط لمدينة العلم.
من غير أي مكتبات خارجية — Python القياسي بس.
بيشغّل الموقع على المنفذ 8000، وأي طلب على / بيروح لـ madina-city.html
الاستخدام:  python3 serve.py
"""
import http.server
import os
import socketserver

PORT = int(os.environ.get("PORT", "8000"))
ROOT = os.path.dirname(os.path.abspath(__file__))
HOME_PAGE = "/madina-city.html"


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        if self.path in ("/", ""):
            self.path = HOME_PAGE
        return super().do_GET()

    def end_headers(self):
        # مانعش الكاش وقت التطوير عشان أي تعديل يبان على طول
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("", PORT), PreviewHandler) as httpd:
        print("المعاينة شغالة على: http://localhost:%d%s" % (PORT, HOME_PAGE))
        print("اقفل السيرفر بـ Ctrl+C")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nقفلنا السيرفر.")
