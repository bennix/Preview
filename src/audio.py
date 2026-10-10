"""Original analytic synthesis, 48 kHz stereo; no samples or pre-existing music."""
from pathlib import Path
import numpy as np
import soundfile as sf
P=Path(__file__).resolve().parents[1]
sr=48000;n=60*sr;t=np.arange(n)/sr
rng=np.random.default_rng(7319)
out=np.zeros((n,2),dtype=np.float64)
def tone(start,end,freq,amp,pan=0):
    i=int(start*sr);j=min(n,int(end*sr));u=t[i:j]-start;dur=end-start
    env=np.sin(np.pi*u/dur)**2
    wave=np.sin(2*np.pi*freq*u+.8*np.sin(2*np.pi*.045*u))
    wave+=.23*np.sin(2*np.pi*freq*2.002*u)+.09*np.sin(2*np.pi*freq*3.001*u)
    out[i:j,0]+=wave*env*amp*np.sqrt((1-pan)/2)
    out[i:j,1]+=wave*env*amp*np.sqrt((1+pan)/2)
# Overlapping, evolving phrases rather than a repeating bar loop.
for start,end,notes,gain in [(0,17,[36.71,73.42,110.],.055),(8,29,[55.,82.41,123.47,164.81],.045),(20,39,[65.41,98.,146.83,220.],.042),(31,48,[36.71,55.,77.78],.056),(49,60,[110.,164.81,246.94],.018)]:
    for k,f in enumerate(notes):tone(start,end,f,gain,(-.6+.4*k))
for start,f in [(13,440),(18.3,659.25),(24,587.33),(28,880),(32.4,739.99),(52.2,987.77)]:
    tone(start,min(60,start+7),f,.014,np.sin(start)*.65)
# A quiet broadband inhalation and collapse, filtered in the frequency domain.
noise=rng.normal(0,1,n);spec=np.fft.rfft(noise);freq=np.fft.rfftfreq(n,1/sr)
spec*=np.exp(-(freq/1500)**2)*(1-np.exp(-(freq/100)**2));wind=np.fft.irfft(spec,n);wind/=np.std(wind)
windenv=.007*np.exp(-((t-11)/5)**2)+.012*np.exp(-((t-39)/4)**2)
out[:,0]+=wind*windenv;out[:,1]+=np.roll(wind,593)*windenv
# Single low-frequency gravitational fall, followed by genuine negative space.
u=np.maximum(0,t-40);fall=np.sin(2*np.pi*(62*u-1.9*u*u))*np.exp(-u/2)*((t>=40)&(t<46))*.07
out+=fall[:,None]
# Sparse stereo reflections.
wet=out.copy()
for delay,gain in [(.173,.14),(.397,.10),(.811,.075),(1.331,.04)]:
    d=int(sr*delay);wet[d:]+=out[:-d,::-1]*gain
fade=np.minimum(np.clip(t/2,0,1),np.clip((60-t)/3,0,1));wet*=fade[:,None]
wet*=.78/max(.78,np.max(np.abs(wet)))
sf.write(P/'exports/original_score.wav',wet,sr,subtype='PCM_24')
print('score',wet.shape,'peak dBFS',20*np.log10(np.max(np.abs(wet))))
