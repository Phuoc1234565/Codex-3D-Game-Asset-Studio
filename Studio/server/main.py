"""Loopback host for Studio. Keep credentials in memory and all client paths opaque."""
import argparse
import contextlib
import hashlib
import http.client
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import logging
from logging.handlers import RotatingFileHandler
import msvcrt
import os
from pathlib import Path
import re
import secrets
import subprocess
import sys
import threading
import time
from urllib.parse import unquote, quote, urlsplit
import webbrowser

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT/'Studio/dist'
WORK = ROOT/'GameAssetsV3/Work/studio-host'
HOST = '127.0.0.1'
IDENT = hashlib.sha256(str(ROOT).lower().encode()).hexdigest()[:18]
TOKEN = secrets.token_urlsafe(32)
stop = threading.Event()
pool = threading.BoundedSemaphore(12)


def safe(path):
    if path.resolve() != path.absolute() or not path.is_relative_to(ROOT):
        raise ValueError('Invalid local path')
    return path


def probe():
    try:
        p = subprocess.run([sys.executable,'-B',str(ROOT/'Setup/doctor.py')],
                           cwd=ROOT, capture_output=True, encoding='utf-8', errors='replace', timeout=140)
        match = re.search(r'^Blender (5\.3\.\d+)',p.stdout,re.M)
        return match.group(1) if match and p.returncode == 0 else ''
    except (OSError, subprocess.TimeoutExpired):
        return ''


class Host(ThreadingHTTPServer):
    daemon_threads = False
    allow_reuse_address = False
    request_queue_size = 40
    def get_request(self):
        conn,addr = super().get_request()
        conn.settimeout(20)
        return conn,addr


class Handler(BaseHTTPRequestHandler):
    server_version = 'Studio'
    sys_version = ''

    def log_message(self,*args):
        pass

    def reply(self, data, code=200, mime='application/json; charset=utf-8', name=None):
        if not isinstance(data,bytes):
            data=json.dumps(data,ensure_ascii=False,allow_nan=False).encode()
        self.send_response(code)
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Cross-Origin-Resource-Policy','same-origin')
        self.send_header('Content-Security-Policy',"default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; worker-src 'self' blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'")
        if name:
            self.send_header('Content-Disposition',"attachment; filename*=UTF-8''"+quote(name,safe=''))
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Content-Type',mime)
        self.end_headers()
        self.wfile.write(data)

    def dispatch(self):
        host=f'{HOST}:{self.server.server_port}'
        if (self.headers.get_all('Host') != [host] or self.headers.get('Sec-Fetch-Site') in ('cross-site','same-site')
            or self.headers.get('Origin','http://'+host) != 'http://'+host):
            return self.reply({'error':'origin'},403)
        parsed=urlsplit(self.path)
        path=unquote(parsed.path,errors='strict')
        if parsed.netloc or parsed.scheme or '\\' in path or '..' in path or ':' in path or '\0' in path:
            raise ValueError('path')
        if self.command=='POST':
            if (self.headers.get_all('Origin') != ['http://'+host] or
                not secrets.compare_digest(self.headers.get('X-Studio-Token','').encode(), TOKEN.encode())):
                return self.reply({'error':'session'},403)
            if stop.is_set():return self.reply({'error':'closing'},503)
            n=int(self.headers.get('Content-Length','-1'))
            if self.headers.get('Transfer-Encoding') or n<0 or n>(20971520 if path=='/api/upload' else 65536):
                if 0<n<=40*1024**2 and path=='/api/upload':
                    while n>0:
                        chunk=self.rfile.read(min(65536,n))
                        if not chunk:break
                        n-=len(chunk)
                return self.reply({'error':'size'},413)
            raw=self.rfile.read(n)
            if len(raw)!=n:raise ValueError('Incomplete upload')
            if path=='/api/upload':
                name=unquote(self.headers.get('X-Filename',''),errors='strict')
                return self.reply(engine.upload(name,raw))
            payload=json.loads(raw or b'{}')
            if not isinstance(payload,dict):raise ValueError('JSON')
            if path=='/api/stop':
                stop.set()
                return self.reply({'closing':True})
            if path=='/api/jobs':
                if not version:raise ValueError('Blender 5.3.x · Doctor.bat')
                return self.reply(engine.create(payload))
            act=re.fullmatch(r'/api/jobs/([^/]+)/(retry|cancel)',path)
            if act and act.group(2)=='retry' and not version:raise ValueError('Doctor.bat')
            if act:return self.reply(engine.action(*act.groups()))
            op=re.fullmatch(r'/api/open/([^/]+)',path)
            if op:return self.reply(engine.action(op.group(1),'open'))
        else:
            if path=='/api/health':return self.reply({'studio':IDENT,'ready':not stop.is_set()})
            if path=='/api/state':
                return self.reply({**engine.state(),'version':version,'blender':bool(version),'token':TOKEN})
            if path.startswith('/api/files/'):
                data,mime,name=engine.file(path)
                return self.reply(data,200,mime,name if 'download' in parsed.query else None)
            if path=='/favicon.ico':return self.reply(b'',204)
            if path=='/sample.png':return self.reply(safe(ROOT/'Media/beacon.png').read_bytes(),200,'image/png')
            if path=='/' or re.fullmatch(r'/assets/[\w.-]+\.(js|css|svg|woff2)',path):
                p=safe(DIST/('index.html' if path=='/' else path[1:]))
                if p.is_file():
                    typ={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2'}
                    return self.reply(p.read_bytes(),200,typ[p.suffix])
        self.reply({'error':'not_found'},404)

    def do_GET(self):
        try:
            with pool:self.dispatch()
        except (ConnectionError,TimeoutError):pass
        except (ValueError,KeyError,TypeError,FileNotFoundError,PermissionError,OverflowError,RecursionError) as e:
            self.reply({'error':str(e)[:400] if type(e)==ValueError and str(ROOT) not in str(e) else 'invalid'},400)
        except Exception as e:
            logging.warning('request failed %s',type(e).__name__)
            self.reply({'error':'internal'},500)
    do_POST=do_GET


def active():
    try:
        port=int(safe(WORK/'port').read_text('ascii'))
        c=http.client.HTTPConnection(HOST,port,timeout=1)
        c.request('GET','/api/health')
        obj=json.loads(c.getresponse().read(512))
        c.close()
        if obj.get('studio')==IDENT and obj['ready']:return port
    except (OSError,ValueError,http.client.HTTPException,AttributeError,KeyError):pass


def announce(port,args):
    address=f'http://{HOST}:{port}'
    print('Studio 4.6 ·',address,flush=True)
    if not args.no_browser:webbrowser.open(address)


def main():
    global engine,version
    parser=argparse.ArgumentParser()
    parser.add_argument('--port',type=int,default=8646)
    parser.add_argument('--no-browser',action='store_true')
    parser.add_argument('--stop',action='store_true')
    args=parser.parse_args()
    os.chdir(ROOT)
    safe(WORK).mkdir(exist_ok=True,parents=True)
    if args.stop:
        port=active()
        if port:
            c=http.client.HTTPConnection(HOST,port,timeout=10)
            c.request('GET','/api/state')
            session=json.loads(c.getresponse().read())['token']
            c.request('POST','/api/stop',b'{}',{'X-Studio-Token':session,'Origin':f'http://{HOST}:{port}'})
            print('Stopping Studio',c.getresponse().status)
        else: print('Studio is not running')
        return
    if not safe(DIST/'index.html').is_file():sys.exit('Studio/dist missing. Extract the complete ZIP.')
    with safe(WORK/'instance.lock').open('a+b') as lock:
        lock.seek(0)
        try:msvcrt.locking(lock.fileno(),msvcrt.LK_NBLCK,1)
        except OSError:
            for _ in range(160):
                port=active()
                if port:return announce(port,args)
                time.sleep(.5)
            sys.exit('Studio is busy. Wait for shutdown or retry.')
        logging.basicConfig(level=logging.INFO,handlers=[RotatingFileHandler(safe(WORK/'studio.log'),maxBytes=256000,backupCount=2,encoding='utf8')],format='%(asctime)s %(message)s')
        print('Checking Blender 5.3.x / Đang kiểm tra Blender…',flush=True)
        version=probe()
        if not version:print('Check Blender with Doctor.bat. Studio viewer only.')
        from engine import Engine
        try:server=Host((HOST,args.port),Handler)
        except OSError:server=Host((HOST,0),Handler)
        with server:
            engine=Engine(ROOT,enabled=bool(version))
            safe(WORK/'port').write_text(str(server.server_port),encoding='ascii')
            thread=threading.Thread(target=server.serve_forever,daemon=True)
            thread.start()
            try:
                if active()!=server.server_port:raise RuntimeError('Health check failed')
                logging.info('Started port %s',server.server_port)
                announce(server.server_port,args)
                print('Ctrl+C or Stop-Studio.bat to stop. Keep this window open.',flush=True)
                while not stop.wait(.4):pass
            except KeyboardInterrupt:stop.set()
            finally:
                server.shutdown()
                server.server_close()
                engine.close()
                logging.info('Stopped')


if __name__=='__main__':main()
