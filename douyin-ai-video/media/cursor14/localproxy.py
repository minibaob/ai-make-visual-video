#!/usr/bin/env python3
"""Minimal unauthenticated local forward proxy for headless Chrome.
Listens on 127.0.0.1:18080, forwards CONNECT tunnels to the egress
proxy from $https_proxy (with its Proxy-Authorization)."""
import os
import socket
import threading
import base64
from urllib.parse import urlparse

UP = urlparse(os.environ["https_proxy"])
UP_HOST, UP_PORT = UP.hostname, UP.port or 3128
AUTH = "Basic " + base64.b64encode(f"{UP.username}:{UP.password}".encode()).decode()
LISTEN = ("127.0.0.1", 18080)


def relay(a, b):
    try:
        while True:
            data = a.recv(65536)
            if not data:
                break
            b.sendall(data)
    except OSError:
        pass
    finally:
        try:
            b.shutdown(socket.SHUT_WR)
        except OSError:
            pass


def handle(client):
    try:
        req = b""
        while b"\r\n\r\n" not in req:
            chunk = client.recv(4096)
            if not chunk:
                return
            req += chunk
        head, _, _ = req.partition(b"\r\n\r\n")
        line = head.split(b"\r\n")[0].decode("latin1")
        method, target, _ver = line.split(" ", 2)
        if method.upper() != "CONNECT":
            client.sendall(b"HTTP/1.1 405 Method Not Allowed\r\n\r\n")
            return
        up = socket.create_connection((UP_HOST, UP_PORT), timeout=30)
        up.sendall(
            f"CONNECT {target} HTTP/1.1\r\nHost: {target}\r\n"
            f"Proxy-Authorization: {AUTH}\r\nProxy-Connection: keep-alive\r\n\r\n".encode()
        )
        resp = b""
        while b"\r\n\r\n" not in resp:
            chunk = up.recv(4096)
            if not chunk:
                return
            resp += chunk
        if b" 200 " not in resp.split(b"\r\n")[0]:
            client.sendall(b"HTTP/1.1 502 Bad Gateway\r\n\r\n")
            up.close()
            return
        client.sendall(b"HTTP/1.1 200 Connection Established\r\n\r\n")
        t1 = threading.Thread(target=relay, args=(client, up), daemon=True)
        t2 = threading.Thread(target=relay, args=(up, client), daemon=True)
        t1.start()
        t2.start()
        t1.join()
        t2.join()
    except OSError:
        pass
    finally:
        try:
            client.close()
        except OSError:
            pass


srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
srv.bind(LISTEN)
srv.listen(50)
print(f"listening on {LISTEN[0]}:{LISTEN[1]} -> {UP_HOST}:{UP_PORT}", flush=True)
while True:
    c, _ = srv.accept()
    threading.Thread(target=handle, args=(c,), daemon=True).start()
