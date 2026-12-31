# Música y efectos originales, sintetizados. Baja sola cuando habla la voz.
# Uso, desde videos/: python3 herramientas/musica-anuncio.py public/anuncio/musica.mp3 (necesita numpy y ffmpeg)
# Los tiempos repiten los de src/guion.js: si cambian allí, cámbialos aquí.
import numpy as np, wave, subprocess, sys
R=48000; dur=[2.586,2.508,4.519,1.646,3.004,4.206,2.691]; t=.2; ini=[]
for i,d in enumerate(dur): ini.append(t); t+=d+(.55 if i==3 else .12)
N=int((t+2.1)*R); out=np.zeros(N); rng=np.random.default_rng(4)
def pon(x,s,g=1):
    i=int(s*R)
    if 0<=i<N: x=x[:N-i]; out[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*R))/R
def kick(): x=T(.28); return np.sin(2*np.pi*(48*x+ (150-48)*(1-np.exp(-x*32))/32))*np.exp(-x*13)
def hat(d=.05): x=T(d); n=np.diff(rng.standard_normal(len(x)+1)); return n*np.exp(-x*75)
def clap(): x=T(.18); n=np.diff(rng.standard_normal(len(x)+1)); return n*np.exp(-x*24)*(1+.6*np.sin(x*2*np.pi*70))
def cuad(f,d,a=9): x=T(d); y=sum(np.sin(2*np.pi*f*k*x)/k for k in (1,3,5,7)); return y*np.exp(-x*a)
def bajo(f,d): x=T(d); return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x))*np.minimum(1,(d-x)*60)*np.minimum(1,x*200)
m=lambda n:440*2**((n-69)/12)
B=60/112; ac=[(45,[69,72,76,81]),(41,[65,69,72,77]),(48,[67,72,76,79]),(43,[67,71,74,79])]
b=0
while b*B<N/R:
    s=b*B; r,ns=ac[(b//4)%4]
    pon(kick(),s,.85); 
    if b%2: pon(clap(),s,.22)
    for h in (0,.5): pon(hat(),s+(h+.0)*B,.1 if h==0 else .17)
    for h,g in ((0,.34),(.75,.26)): pon(bajo(m(r),.24),s+h*B,g)
    for k in range(4):
        if (b*4+k)%16 in (0,3,6,8,11,14): pon(cuad(m(ns[(b*4+k*3)%4]),.22),s+k*B/4,.10)
    b+=1
env=np.ones(N)
for a,d in zip(ini,dur): env[int(a*R):int((a+d)*R)]=.34
k=int(.12*R); env=np.convolve(np.pad(env,(k,k),mode='edge'),np.ones(k)/k,mode='same')[k:-k]
out*=env*.42
def bloques(s,d=.5):
    for i in range(14): pon(cuad(m(rng.choice([72,76,79,84,88])),.05,60),s+i*d/14,.055)
org=[0,2.586,5.094,9.613,11.259,14.263,18.469]; W=lambda l,w: ini[l]+w-org[l]
for s in (W(1,3.24),W(2,5.3)-.3,W(2,6.76)-.3,W(2,7.94)-.3,W(2,8.98)-.3,*[ini[i]-.3 for i in (3,4,5,6)]): bloques(s,.45)
def golpe(s,n): pon(cuad(m(n),.35,8),s,.14); pon(kick(),s,.35)
golpe(W(3,9.88),72); golpe(W(3,10.64),76)
for i,n in enumerate((69,72,76)): pon(cuad(m(n),.3,9),W(4,11.58)+i*.1,.1)
golpe(W(4,12.34),81); golpe(W(5,17.18)-.1,79); golpe(W(6,19.26),81)
for i,n in enumerate((69,72,76,81)): pon(cuad(m(n),.5,5),t+.05+i*.08,.12)
f=int(.7*R); out[-f:]*=np.linspace(1,0,f)
out=np.tanh(out*1.1); w=wave.open('/tmp/musica-anuncio.wav','wb'); w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32000).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/musica-anuncio.wav','-ac','2','-b:a','160k',sys.argv[1]],check=True); print(N/R)
