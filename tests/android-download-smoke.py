import functools,threading,hashlib,os
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root));threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'),headless=True,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage'])
 page=b.new_page(accept_downloads=True)
 page.goto(f'http://127.0.0.1:{server.server_port}/download.html')
 with page.expect_download(timeout=120000) as d:page.get_by_role('button',name='Download APK').click()
 f=d.value
 assert f.suggested_filename=='Yatra-4.4.0.apk'
 h=hashlib.sha256(Path(f.path()).read_bytes()).hexdigest()
 assert h=='8336ccb9e14f3fd6c9baa3ee4cc1880bd0b7cb96eb91a9823e055c34c2320f59'
 print('APK browser download reconstructed and verified',h,flush=True)
 b.close()
server.shutdown()
