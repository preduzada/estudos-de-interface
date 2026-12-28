"""Janela nativa do Explorador de Arquivos: WebView2 dentro de uma janela real do Windows.
Mica no fundo e uma superficie so: sem barra de titulo, com os botoes de minimizar/maximizar/fechar na propria pagina.
Abas, sempre no topo, posicao e tamanho lembrados, arrastar para dentro e para fora."""
import os,sys,json,time,threading,urllib.parse,ctypes,ctypes.wintypes as w
from pythonnet import load
load('netfx'); import clr
CASA=os.environ.get('MEUPC_DADOS','C:\\MeuApp'); SDK=os.path.join(os.environ.get('MEUPC_SDK','C:\\MeuApp'),'webview2sdk','1.0.4443.33')
os.environ['PATH']=os.path.join(SDK,'runtimes','win-x64','native')+';'+os.environ['PATH']
for n in('System.Windows.Forms','System.Drawing',os.path.join(SDK,'lib','net462','Microsoft.Web.WebView2.Core.dll'),os.path.join(SDK,'lib','net462','Microsoft.Web.WebView2.WinForms.dll')): clr.AddReference(n)
import System.Windows.Forms as F
from System import Action,Array,String
from System.Drawing import Color,Size,Icon
from System.Collections.Specialized import StringCollection
from System.IO import MemoryStream
from System.Threading import Thread,ThreadStart,ApartmentState
from Microsoft.Web.WebView2.WinForms import WebView2
from Microsoft.Web.WebView2.Core import CoreWebView2MemoryUsageTargetLevel as Mem
u=ctypes.windll.user32; d=ctypes.windll.dwmapi; g=ctypes.windll.gdi32; cc=ctypes.windll.comctl32; LR=ctypes.c_ssize_t
SUB=ctypes.WINFUNCTYPE(LR,w.HWND,w.UINT,w.WPARAM,w.LPARAM,ctypes.c_size_t,ctypes.c_size_t)
cc.DefSubclassProc.argtypes=[w.HWND,w.UINT,w.WPARAM,w.LPARAM]; cc.DefSubclassProc.restype=LR; cc.SetWindowSubclass.argtypes=[w.HWND,SUB,ctypes.c_size_t,ctypes.c_size_t]
d.DwmDefWindowProc.argtypes=[w.HWND,w.UINT,w.WPARAM,w.LPARAM,ctypes.POINTER(LR)]
u.SetWindowPos.argtypes=[w.HWND,w.HWND]+[ctypes.c_int]*4+[w.UINT]; u.SetWindowRgn.argtypes=[w.HWND,w.HRGN,w.BOOL]; u.MonitorFromRect.restype=w.HMONITOR; u.MonitorFromWindow.restype=w.HMONITOR
g.CreateRectRgn.restype=w.HRGN; g.CombineRgn.argtypes=[w.HRGN]*3+[ctypes.c_int]; g.DeleteObject.argtypes=[w.HGDIOBJ]
class MARG(ctypes.Structure): _fields_=[(n,ctypes.c_int) for n in 'lrtb']
class WP(ctypes.Structure): _fields_=[('n',w.UINT),('flags',w.UINT),('show',w.UINT),('mi',w.POINT),('ma',w.POINT),('r',w.RECT)]
class MI(ctypes.Structure): _fields_=[('cb',w.DWORD),('m',w.RECT),('t',w.RECT),('f',w.DWORD)]
TITULO='Explorador de Arquivos'; ESTADO=os.environ.get('MEUPC_JANELA',os.path.join(CASA,'janela.json')); ALTURA=48
def tema():
    """Tema, transparencia e cor de destaque que o dono usa no Windows."""
    import winreg
    def le(c,n,p):
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER,c) as k: return winreg.QueryValueEx(k,n)[0]
        except OSError: return p
    P=r'Software\Microsoft\Windows\CurrentVersion\Themes\Personalize'; tons=[]
    b=le(r'Software\Microsoft\Windows\CurrentVersion\Explorer\Accent','AccentPalette',b'')
    if len(b)>=28: tons=['#%02x%02x%02x'%tuple(b[i:i+3]) for i in range(0,28,4)]
    return dict(claro=bool(le(P,'AppsUseLightTheme',1)),mica=bool(le(P,'EnableTransparency',1)),tons=tons)
def cortado():
    try: q=F.Clipboard.GetData('Preferred DropEffect'); return bool(q is not None and q.ReadByte()&2 )
    except Exception: return False
class Janela:
    todas=[]
    def __init__(s,url,ao_mexer=None,estado=None,principal=True,escolha=None,ao_fechar=None):
        s.escolha=escolha; s.ao_fechar=ao_fechar
        s.url=url; s.ao_mexer=ao_mexer or (lambda *a:0); s.cheia=False; s.principal=principal; s.e=estado or {}; s.pronta=False
        f=s.f=F.Form(); f.Text=TITULO+'\u200b'; f.Size=Size(1320,860); f.MinimumSize=Size(720,480); f.ControlBox=False; f.BackColor=Color.Black; f.StartPosition=F.FormStartPosition.CenterScreen
        ic=os.path.join(CASA,'explorador.ico'); ic=ic if os.path.exists(ic) else os.path.join(CASA,'meupc.ico')
        if os.path.exists(ic): f.Icon=Icon(ic)
        if escolha: f.ShowInTaskbar=False      # antes do Handle: trocar depois recria a janela e perde o resto
        s.h=f.Handle.ToInt64(); s.wv=WebView2(); s.wv.DefaultBackgroundColor=Color.Transparent; f.Controls.Add(s.wv)
        s._p=SUB(s.proc); cc.SetWindowSubclass(w.HWND(s.h),s._p,1,0); s.veste(); u.SetWindowPos(s.h,None,0,0,0,0,0x37)
        if s.e.get('r'): s.repoe()
        f.Resize+=lambda a,b:s.arruma(); f.FormClosing+=lambda a,b:s.fecha(); f.Shown+=lambda a,b:s.nasce(); Janela.todas.append(s)
    def attr(s,a,v): return d.DwmSetWindowAttribute(w.HWND(s.h),a,ctypes.byref(ctypes.c_int(v)),4)
    def veste(s):
        t=tema(); s.attr(20,0 if t['claro'] else 1); s.attr(35,-2)      # sem a faixa de titulo que o Windows pinta com a cor de destaque quando a janela esta ativa
        s.attr(38,2 if t['mica'] else 1); d.DwmExtendFrameIntoClientArea(w.HWND(s.h),ctypes.byref(MARG(-1,-1,-1,-1)))
        if s.pronta: s.diz('tema',tema=t)
    def esc(s): return u.GetDpiForWindow(w.HWND(s.h))/96
    def arruma(s):
        z=u.IsZoomed(w.HWND(s.h)); mini=u.IsIconic(w.HWND(s.h))
        if s.pronta:
            c=s.wv.CoreWebView2; c.MemoryUsageTargetLevel=Mem.Low if mini else Mem.Normal
            if mini: s.diz('dorme')
        if mini: return
        cs=s.f.ClientSize; s.wv.SetBounds(0,0,cs.Width,cs.Height)
        if s.pronta: s.diz('medida',maximizada=bool(z),cheia=s.cheia)
    def proc(s,h,m,wp,lp,i,r):
        if m==0x83 and wp:                       # area do titulo passa a ser do app
            p=ctypes.cast(lp,ctypes.POINTER(w.RECT)); o=(p[0].left,p[0].top,p[0].right,p[0].bottom)
            if s.cheia: return 0
            cc.DefSubclassProc(h,m,wp,lp); dpi=u.GetDpiForWindow(h); p[0].top=o[1]+(u.GetSystemMetricsForDpi(33,dpi)+u.GetSystemMetricsForDpi(92,dpi) if u.IsZoomed(h) else 0); return 0
        if m==0x84 and not s.cheia:
            k=cc.DefSubclassProc(h,m,wp,lp)
            if k==1:
                y=ctypes.c_short(lp>>16&0xffff).value; q=w.RECT(); u.GetWindowRect(h,ctypes.byref(q)); e=s.esc()
                if y<q.top+6*e and not u.IsZoomed(h): return 12
                if y<q.top+ALTURA*e: return 2
            return k
        if m in(0x1A,0x320): s.f.BeginInvoke(Action(s.veste))      # tema ou cor de destaque mudou
        return cc.DefSubclassProc(h,m,wp,lp)
    def nasce(s):
        s.wv.CoreWebView2InitializationCompleted+=s.liga
        from Microsoft.Web.WebView2.WinForms import CoreWebView2CreationProperties
        p=CoreWebView2CreationProperties(); p.UserDataFolder=os.environ.get('MEUPC_WV',os.path.join(CASA,'webview2')); p.AdditionalBrowserArguments='--disable-features=msSmartScreenProtection,Translate --disable-background-networking --autoplay-policy=no-user-gesture-required'; p.Language='pt-BR'
        s.wv.CreationProperties=p; s.wv.EnsureCoreWebView2Async(None)
        s.arruma()
    def liga(s,_,e):
        if '--dev' in sys.argv: print('webview2',e.IsSuccess,flush=True)
        if not e.IsSuccess: return F.MessageBox.Show('O WebView2 do Windows não abriu. '+str(e.InitializationException.Message),TITULO)
        c=s.wv.CoreWebView2; q=c.Settings; q.IsNonClientRegionSupportEnabled=True; q.AreDefaultContextMenusEnabled=False; q.IsStatusBarEnabled=False; q.IsZoomControlEnabled=False; q.IsPasswordAutosaveEnabled=False; q.IsGeneralAutofillEnabled=False
        q.AreBrowserAcceleratorKeysEnabled=False; q.AreDevToolsEnabled='--dev' in sys.argv
        c.WebMessageReceived+=s.ouve; c.NewWindowRequested+=lambda a,b:setattr(b,'Handled',True)
        c.NavigationStarting+=lambda a,b:setattr(b,'Cancel',not b.Uri.startswith('http://127.0.0.1:')); s.pronta=True; c.Navigate(s.url); s.arruma()
        if '--dev' in sys.argv: c.NavigationCompleted+=lambda a,b:print('navegou',b.IsSuccess,b.WebErrorStatus,flush=True)
    def diz(s,t,**k):
        try: s.wv.CoreWebView2.PostWebMessageAsJson(json.dumps(dict(t=t,**k)))
        except Exception: pass
    def ouve(s,_,e):
        try: b=json.loads(e.WebMessageAsJson); t=b.get('t')
        except ValueError: return
        L=[]
        if e.AdditionalObjects:
            for o in e.AdditionalObjects:
                p=getattr(o,'Path',None)
                if p: L.append(str(p))
        def faz():
            if t=='pronto': s.diz('tema',tema=tema()); s.arruma(); s.diz('topo',on=bool(s.f.TopMost))
            elif t=='topo': s.f.TopMost=bool(b.get('on')); s.diz('topo',on=bool(s.f.TopMost)); s.guarda()
            elif t=='cheia': s.tela_cheia(bool(b.get('on')))
            elif t=='arrastar': s.leva(b.get('paths') or [])
            elif t=='soltou': s.diz('soltou',paths=L,x=b.get('x'),y=b.get('y'))
            elif t=='janela': n=Janela(s.url+'#'+str(b.get('lugar','')),s.ao_mexer,principal=False); n.f.Show()
            elif t=='copiar' and b.get('paths'):
                c=StringCollection(); [c.Add(p) for p in b['paths'] if os.path.exists(p)]
                if c.Count: o=F.DataObject(); o.SetFileDropList(c); o.SetData('Preferred DropEffect',MemoryStream(bytes([2 if b.get('corta') else 5,0,0,0]))); F.Clipboard.SetDataObject(o,True)
            elif t=='texto' and b.get('v'): F.Clipboard.SetText(str(b['v']))
            elif t=='colar': s.diz('colou',paths=[str(p) for p in F.Clipboard.GetFileDropList()] if F.Clipboard.ContainsFileDropList() else [],recorta=cortado())
            elif t=='fechar': s.f.Close()
            elif t=='mini': s.f.WindowState=F.FormWindowState.Minimized
            elif t=='max': s.f.WindowState=F.FormWindowState.Normal if u.IsZoomed(w.HWND(s.h)) else F.FormWindowState.Maximized
            elif t=='borda': u.ReleaseCapture(); u.PostMessageW(w.HWND(s.h),0x112,0xF000|int(b.get('lado',3)),0)     # puxar a borda de cima
            elif t=='pasta': s.diz('ir',path=str(b.get('path','')))
        s.f.BeginInvoke(Action(faz))
    def leva(s,ps):
        """Arrastar para fora: o Windows recebe os arquivos de verdade, como no Explorer."""
        ps=[p for p in ps if os.path.exists(p)]
        if not ps: return
        o=F.DataObject(); o.SetData(F.DataFormats.FileDrop,Array[String](ps)); r=s.f.DoDragDrop(o,F.DragDropEffects.Copy|F.DragDropEffects.Move|F.DragDropEffects.Link)
        s.diz('arrastou',efeito=str(r)); s.ao_mexer(ps,str(r))
    def tela_cheia(s,on):
        if on==s.cheia: return
        if on:
            s._antes=(s.place(),s.f.TopMost); s.cheia=True; m=MI(); m.cb=ctypes.sizeof(m); u.GetMonitorInfoW(w.HMONITOR(u.MonitorFromWindow(w.HWND(s.h),2)),ctypes.byref(m)); r=m.m
            if u.IsZoomed(w.HWND(s.h)): u.ShowWindow(w.HWND(s.h),9)
            s.attr(33,1); u.SetWindowPos(s.h,None,r.left,r.top,r.right-r.left,r.bottom-r.top,0x24)
        else:
            s.cheia=False; s.attr(33,0); u.SetWindowPlacement(w.HWND(s.h),ctypes.byref(s._antes[0])); u.SetWindowPos(s.h,None,0,0,0,0,0x37)
        s.arruma()
    def place(s): p=WP(); p.n=ctypes.sizeof(p); u.GetWindowPlacement(w.HWND(s.h),ctypes.byref(p)); return p
    def guarda(s):
        if not s.principal: return
        p=s._antes[0] if s.cheia else s.place(); r=p.r
        try:
            t=ESTADO+'.tmp'; json.dump(dict(r=[r.left,r.top,r.right,r.bottom],max=p.show==3 or bool(p.flags&2 and p.show==2),topo=bool(s.f.TopMost)),open(t,'w')); os.replace(t,ESTADO)
        except OSError: pass
    def repoe(s):
        r=w.RECT(*s.e['r'])
        if u.MonitorFromRect(ctypes.byref(r),0):                       # a tela onde estava ainda existe
            p=s.place(); p.r=r; p.show=0; u.SetWindowPlacement(w.HWND(s.h),ctypes.byref(p)); s.f.StartPosition=F.FormStartPosition.Manual
        if s.e.get('max'): s.f.WindowState=F.FormWindowState.Maximized
        s.f.TopMost=bool(s.e.get('topo'))
    def fecha(s):
        s.guarda(); s in Janela.todas and Janela.todas.remove(s)
        if s.ao_fechar: s.ao_fechar(s)
    def frente(s):
        """Traz para a frente mesmo quando outro programa esta com o foco."""
        if u.IsIconic(w.HWND(s.h)): u.ShowWindow(w.HWND(s.h),9)
        s.f.Show(); h=w.HWND(s.h); na=lambda:u.GetForegroundWindow()==s.h; u.SetForegroundWindow(h)
        if not na(): u.keybd_event(0xE8,0,0,0); u.keybd_event(0xE8,0,2,0); u.SetForegroundWindow(h)      # tecla que nao existe: da a vez a este programa, sem abrir menu em outro
        if not na():
            eu=ctypes.windll.kernel32.GetCurrentThreadId(); ou=u.GetWindowThreadProcessId(w.HWND(u.GetForegroundWindow()),None)
            if ou and ou!=eu: u.AttachThreadInput(ou,eu,True); u.BringWindowToTop(h); u.SetForegroundWindow(h); u.AttachThreadInput(ou,eu,False)
        if not na() and not s.f.TopMost: u.SetWindowPos(h,w.HWND(-1),0,0,0,0,0x13); u.SetWindowPos(h,w.HWND(-2),0,0,0,0,0x13)      # ultimo recurso: pelo menos por cima
        s.wv.Focus()
class App:
    """Dono das janelas. Pode viver sem nenhuma aberta (fundo=True): assim Win+E e as janelas de abrir e salvar respondem na hora."""
    def __init__(s,url,ao_mexer=None,fundo=False,ao_abrir=None,ao_vazio=None): s.ao_vazio=ao_vazio; s.url=url; s.ao_mexer=ao_mexer; s.fundo=fundo; s.ao_abrir=ao_abrir; s.ui=None; s.nova=False; s.pronto=threading.Event()
    def faz(s,f):
        s.pronto.wait(20); s.ui.BeginInvoke(Action(f))
    def principal(s): return next((j for j in Janela.todas if j.principal),None)
    def abre(s,path=None,foco=None):
        """Abre a janela, ou traz a que ja existe e leva ate a pasta pedida."""
        def f():
            j=s.principal(); lugar='' if path is None else dict(t='pasta',path=path,k=foco,nome=os.path.basename(path.rstrip('\\')) or path or 'Este computador')
            if j:
                j.frente()
                if lugar: j.diz('ir',**{'path':path,'foco':foco})
                return
            try: e=json.load(open(ESTADO))
            except (OSError,ValueError): e={}
            h='' if not lugar else '#'+urllib.parse.quote(json.dumps(dict(vai=lugar)))
            j=Janela(s.url+h,s.ao_mexer,e,ao_fechar=s.fechou); j.f.Show(); j.frente()
            if s.ao_abrir: s.ao_abrir(j)
        s.faz(f)
    def escolhe(s,ped,ao_fim):
        """Janela de abrir ou salvar, pedida por outro programa. ao_fim recebe a resposta uma vez so."""
        def f():
            feito=[]; 
            def fim(r):
                if feito: return
                feito.append(1); ao_fim(r)
            j=Janela(s.url+'#'+urllib.parse.quote(json.dumps(dict(escolhe={k:x for k,x in ped.items() if k!='dono' and k[0]!='_'}))),s.ao_mexer,principal=False,escolha=fim,ao_fechar=lambda j:fim(None))
            r=w.RECT(); dono=int(ped.get('dono') or 0); e=j.esc(); W,H=int(1080*e),int(700*e)
            if not(dono and u.GetWindowRect(w.HWND(dono),ctypes.byref(r)) and r.right>r.left and not u.IsIconic(w.HWND(dono))): r=w.RECT(0,0,u.GetSystemMetrics(0),u.GetSystemMetrics(1))
            m=MI(); m.cb=ctypes.sizeof(m); u.GetMonitorInfoW(w.HMONITOR(u.MonitorFromRect(ctypes.byref(r),2)),ctypes.byref(m)); t=m.t; W,H=min(W,t.right-t.left-40),min(H,t.bottom-t.top-40)
            X=max(t.left+20,min((r.left+r.right-W)//2,t.right-W-20)); Y=max(t.top+20,min((r.top+r.bottom-H)//2,t.bottom-H-20)); u.SetWindowPos(j.h,None,X,Y,W,H,0x14)
            j.f.StartPosition=F.FormStartPosition.Manual; j.f.TopMost=True; j.f.Show(); u.SetWindowPos(j.h,None,X,Y,W,H,0x14); j.frente(); ped['_j']=j; ped['_ev'].set() if '_ev' in ped else 0
        s.faz(f)
    def fecha_escolha(s,ped):
        j=ped.get('_j')
        if j: s.faz(lambda:j.f.Close())
    def fechou(s,j):
        if s.ao_vazio and not any(not j.escolha for j in Janela.todas): s.ao_vazio()
        if not s.fundo and not Janela.todas: s.ui.BeginInvoke(Action(F.Application.Exit))
    def roda(s,ao_ligar=None):
        u.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))
        def f():
            F.Application.EnableVisualStyles(); s.ui=F.Control(); s.ui.CreateControl(); s.ui.Handle; s.pronto.set()
            if ao_ligar: ao_ligar()
            F.Application.Run()
        t=Thread(ThreadStart(f)); t.SetApartmentState(ApartmentState.STA); t.Start(); t.Join()
def abrir(url,ao_mexer=None,ao_abrir=None):
    a=App(url,ao_mexer,ao_abrir=ao_abrir); a.roda(a.abre)
