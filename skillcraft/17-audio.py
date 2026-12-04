import json,sys,numpy as np,subprocess,wave
from pathlib import Path
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(".")
SR=44100
tim=json.load(open(OUT/"tim.json")); ev=json.load(open(OUT/"events.json")); total=tim["total"]
N=int(total*SR); rng=np.random.default_rng(3)
def load(i):
    subprocess.check_call(["ffmpeg","-v","error","-y","-i",str(OUT/f"a/s{i}.mp3"),"-ar",str(SR),"-ac","1",str(OUT/f"a/s{i}.wav")])
    w=wave.open(str(OUT/f"a/s{i}.wav"));d=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;return d
voice=np.zeros(N,np.float32)
for i,s in enumerate(tim["sent"]):
    d=load(i);a=int(s["start"]*SR);d=d[:int(s["dur"]*SR)+int(.1*SR)]
    f=int(.02*SR);d[-f:]*=np.linspace(1,0,f);voice[a:a+len(d)]+=d[:N-a]
def env(n,att=.002,dec=8):
    t=np.arange(n)/SR;return np.minimum(t/att,1)*np.exp(-t*dec)
def add(buf,t,x,g):
    a=int(t*SR); 
    if a<0 or a>=N: return
    x=x[:N-a];buf[a:a+len(x)]+=x*g
sfx=np.zeros(N,np.float32)
def pop():
    n=int(.04*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*1100*t)*env(n,.001,70)  # short fixed-pitch blip (the old falling-pitch pop sounded like 'uá')
def tick():
    n=int(.05*SR);return np.sin(2*np.pi*1800*np.arange(n)/SR)*env(n,.0005,90)*.6
def key():
    n=int(.03*SR);x=rng.standard_normal(n)*env(n,.0003,140);return np.convolve(x,[1,-.9],'same')*.5
def click():
    n=int(.08*SR);x=rng.standard_normal(n)*env(n,.0003,70);return np.convolve(x,[1,-.7],'same')*.7+np.sin(2*np.pi*900*np.arange(n)/SR)*env(n,.0005,60)*.3
def whoosh():
    n=int(.5*SR);x=rng.standard_normal(n);t=np.arange(n)/SR
    # moving lowpass via cumulative smoothing with varying alpha
    y=np.zeros(n);s=0
    for i in range(n):
        a=.02+.35*np.sin(np.pi*i/n)**2; s+=a*(x[i]-s); y[i]=s
    return y*np.sin(np.pi*t/.5)**2*2.2
def ding():
    n=int(.7*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*1318*t)+.5*np.sin(2*np.pi*1975*t))*env(n,.002,5)*.5
M={"pop":(pop,.18),"tick":(tick,.18),"key":(key,.3),"click":(click,.35),"whoosh":(whoosh,.0),"ding":(ding,.15)}  # no whoosh, no pad, no beat
cache={k:v[0]() for k,v in M.items()}
for e in ev:
    add(sfx,e["t"],cache[e["k"]],M[e["k"]][1])
# scene transition whooshes
starts=sorted({s["start"] for s in tim["sent"] if s["scene"]!=None})
prev=None
for s in tim["sent"]:
    if prev is not None and s["scene"]!=prev: add(sfx,s["start"]-.2,cache["whoosh"],0)
    prev=s["scene"]
# music: soft pad + pulse
mus=np.zeros(N,np.float32);t=np.arange(N)/SR
chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]
for k in range(int(total//3)+1):
    a=int(k*3*SR);L=int(3.4*SR);tt=np.arange(L)/SR
    e=np.minimum(tt/.8,1)*np.minimum((3.4-tt)/.8,1)
    x=sum(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*2.005*tt)+.3*np.sin(2*np.pi*f*.5*tt) for f in chords[k%4])*e/8
    x=x[:N-a];mus[a:a+len(x)]+=x
beat=np.zeros(N,np.float32)
for k in range(int(total*2)):
    n=int(.15*SR);tt=np.arange(n)/SR;kick=np.sin(2*np.pi*(90*np.exp(-tt*25)+45)*tt)*env(n,.001,18)
    if k%2==0: add(beat,k*.5,kick,.5)
    else: add(beat,k*.5,np.convolve(rng.standard_normal(int(.04*SR))*env(int(.04*SR),.0003,80),[1,-.5],'same'),.15)
music=mus*0  # pad off: its 3s swells sounded like breathing "han han"
# duck music under voice
vr=np.abs(voice);k=int(.08*SR);sm=np.convolve(vr,np.ones(k)/k,'same');duck=1-.55*np.clip(sm*12,0,1)
music*=duck
mix=voice*1.0+sfx*.9+music*.22
mix=np.tanh(mix*1.1)
mix=(mix/np.max(np.abs(mix))*.93*32767).astype(np.int16)
w=wave.open(str(OUT/"mix.wav"),"wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(mix.tobytes());w.close()
print("ok",N/SR)
