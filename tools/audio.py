"""Genera los MP3 de Listening y del examinador a partir de los guiones.
Uso: python3 tools/audio.py <carpeta de modelos> <guiones.json> [trozo/total]
Modelos: kokoro-v1.0.onnx y voices-v1.0.bin (Apache 2.0), Piper en_GB-vctk y en_GB-alba (datos CC BY 4.0)."""
import json,sys,os,numpy as np,lameenc
from kokoro_onnx import Kokoro
D,J=sys.argv[1],sys.argv[2];i,n=map(int,(sys.argv[3] if len(sys.argv)>3 else '0/1').split('/'))
R=24000;OUT=os.path.join(os.path.dirname(__file__),'..','audio')
import onnxruntime as rt
o=rt.SessionOptions();o.intra_op_num_threads=1
kok=Kokoro.from_session(rt.InferenceSession(D+'/kokoro-v1.0.onnx',o),D+'/voices-v1.0.bin')
from piper_tts import PiperVoice,SynthesisConfig
P={}
def piper(name):
    if name not in P:
        f=f'{D}/x_vits-piper-en_GB-{name}-medium/vits-piper-en_GB-{name}-medium/en_GB-{name}-medium.onnx'
        P[name]=(PiperVoice.load(f),json.load(open(f+'.json')).get('speaker_id_map') or {})
    return P[name]
def clean(t): return t.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')
def tts(v,t):
    t=clean(t)
    if v[0]=='k':
        a,r=kok.create(t,voice=v[2:],speed=.98,lang='en-us' if v[2]=='a' else 'en-gb')
    else:
        m,ids=piper('alba' if v=='a' else 'vctk');r=22050
        a=np.concatenate([np.concatenate([c.audio_float_array,np.zeros(int(r*.16),np.float32)]) for c in m.synthesize(t.replace('"',''),SynthesisConfig(speaker_id=ids.get(v[2:]) if ids else None,length_scale=1.06))])
    if r!=R: a=np.interp(np.arange(0,len(a),r/R),np.arange(len(a)),a).astype(np.float32)
    s=np.where(np.abs(a)>.008)[0];a=a[max(0,s[0]-800):s[-1]+1600]
    act=a[np.abs(a)>.01];return a*(.085/np.sqrt(np.mean(act**2)))
def sil(s): return np.zeros(int(R*s),np.float32)
for x in [y for k,y in enumerate(json.load(open(J))) if k%n==i]:
    b=[sil(.3)];prev=None
    for who,t in x['s']:
        if x.get('say') and who!=prev: b+=[sil(1.4 if prev else 0),tts('k:bf_alice','Speaker '+['one','two','three','four','five'][int(who)-1]),sil(.9)]
        elif prev is not None: b.append(sil(.65 if who==prev else .28))
        b.append(tts(x['voz'][who],t));prev=who
    a=np.clip(np.concatenate(b+[sil(.5)]),-.98,.98)
    e=lameenc.Encoder();e.set_bit_rate(56);e.set_in_sample_rate(R);e.set_channels(1);e.set_quality(2);e.silence()
    open(f'{OUT}/{x["file"]}.mp3','wb').write(e.encode((a*32767).astype(np.int16).tobytes())+e.flush());print(x['file'],round(len(a)/R),'s',flush=True)
