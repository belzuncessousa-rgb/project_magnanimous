"""Render the Kunasai score and desk effects. Requires numpy, scipy and soundfile."""
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = Path(__file__).resolve().parents[1]
SR = 44100
TAU = 2*np.pi
rng = np.random.default_rng(81226)


def time(seconds):
    return np.arange(round(seconds*SR))/SR


def air(t, low, high):
    band = butter(2, [low, high], fs=SR, btype='bandpass', output='sos')
    x = sosfilt(band, rng.normal(size=len(t)))
    return x / np.std(x)


def add(mix, start, x, pan=0):
    i = round(start*SR)
    data = mix[i:i+len(x)]
    data += x[:len(data), None]*np.sqrt([(1-pan)/2, (1+pan)/2])


def export(name, mix, rms, peak):
    mix -= mix.mean(axis=0)
    edge = min(len(mix)//10, 1100 if name.startswith('music') else 100)
    fade = np.sin(np.linspace(0,np.pi/2,edge))**2
    mix[:edge] *= fade[:,None]
    mix[-edge:] *= fade[::-1,None]
    mix *= min(rms/np.sqrt(np.mean(mix**2)), peak/np.max(abs(mix)))
    for folder, ext in [('artifacts/audio-masters','wav'), ('public/audio','ogg')]:
        path = ROOT/folder/(name+'.'+ext)
        path.parent.mkdir(parents=True,exist_ok=True)
        with sf.SoundFile(path,'w',SR,2,subtype='PCM_24' if ext=='wav' else 'VORBIS') as out:
            for i in range(0,len(mix),4096):
                out.write(mix[i:i+4096])
    y,sr = sf.read(path)
    assert sr==SR and y.shape==mix.shape and np.max(abs(y))<.95 and np.isfinite(y).all()
    print(name, len(y)/SR, 'seconds, peak / RMS dB', np.round(20*np.log10([np.max(abs(y)),np.sqrt(np.mean(y*y))]),1),flush=True)


def note(mix, start, midi, gain, pan, duration=6, bowed=False):
    t = time(duration)
    f = 440*2**((midi-69)/12)
    if bowed:
        env = np.sin(np.pi*t/duration)**1.65
        phase = TAU*t*f + .24*np.sin(TAU*.31*t+pan)
        x = sum(a*np.sin(phase*h+.4*h) for h,a in enumerate([0,1,.36,.19,.07,.028]))
        x += .23*np.sin(TAU*(f+.18)*t)+.017*air(t,240,1400)
    else:
        env = (1-np.exp(-t/.006))*np.exp(-t*.83)*np.minimum(1,(duration-t)/.35)
        x = sum(a*np.exp(-t*h*.24)*np.sin(TAU*f*h*(1+.00013*h*h)*t)
                for h,a in enumerate([0,1,.47,.21,.08,.055,.025]))
        x += .23*np.sin(TAU*(f-.43)*t)+.065*air(t,250,1700)*np.exp(-t*43)
    add(mix,start,x*env*gain,pan)


def score(name, seconds, roots, motif, spacing):
    t = time(seconds)
    mix = np.zeros((len(t),2))
    for side in [-.8,.8]:
        gust = (.6+.25*np.sin(.37*t+side)+.15*np.sin(.71*t))
        add(mix,0,.023*air(t,95,800)*gust,side)
    bar = seconds/len(roots)
    for i,root in enumerate(roots):
        start = bar*i
        for pitch,delay,gain,pan in [(root,0,.39,-.13),(root+7,1,.18,.42),(root+14,2.1,.11,-.55)]:
            note(mix,start+delay,pitch,gain,pan,bar*1.55,True)
        if i%spacing == 0:
            for j,(beat,pitch) in enumerate(motif[(i//spacing)%len(motif)]):
                note(mix,start+beat*bar,pitch,.56 if j==0 else .36+.12*rng.random(),rng.uniform(-.42,.42))
                if j==0:
                    note(mix,start+beat*bar+.045,root+12,.24,-.21)
    # Separate early reflections and a diffuse stereo room tail.
    r = time(3.6)
    dry = mix.mean(axis=1)
    for channel in range(2):
        ir = air(r,180,3600)*np.exp(-r*2.2)*(r>.033)
        ir *= .25/np.linalg.norm(ir)
        for d,g in [(.084,.13),(.213,.09),(.482,.065)]:
            ir[round((d+channel*.013)*SR)] += g
        mix[:,channel] += fftconvolve(dry,ir)[:len(t)]
    mix *= (np.minimum(1,t/1.6)*np.minimum(1,(seconds-t)/4.2))[:,None]
    export('music/'+name,mix,.064 if seconds<50 else .043,.54)


def effect(name, seconds, taps, sweeps=(), bells=()):
    mix = np.zeros((round(seconds*SR),2))
    for start,f,g in taps:
        t = time(.19)
        body = sum(a*np.sin(TAU*f*h*t)*np.exp(-k*t) for h,a,k in [(1,1,45),(1.57,.47,69),(3.19,.29,96)])
        add(mix,start,g*(body+.54*air(t,640,5100)*np.exp(-144*t))*(1-np.exp(-t*1500)))
    for start,d,g,pan in sweeps:
        t = time(d)
        flutter = .6+.22*np.sin(85*t)+.15*np.cos(139*t)+.1*np.sin(361*t)
        x = (.6*air(t,460,1700)+.23*air(t,2400,6900))*flutter*np.sin(np.pi*t/d)**1.8
        add(mix,start,g*x,pan)
    for start,f,g in bells:
        t = time(seconds-start)
        x = np.sin(TAU*f*t)+.19*np.sin(TAU*2.006*f*t)
        add(mix,start,g*x*(1-np.exp(-t/.012))*np.exp(-6*t)*np.minimum(1,(len(t)/SR-t)/.09))
    export('sfx/'+name,mix,.075,.46)


if __name__ == '__main__':
    effect('ui-confirm',.19,[(0,385,.8),(.043,530,.32)])
    effect('ui-back',.21,[(0,315,.51),(.061,206,.74)])
    effect('choice-select',.25,[(.012,232,.84),(.039,461,.25)],[(0,.125,.22,.1)])
    effect('tablet-open',.67,[(0,186,.75),(.063,490,.22)],[(.02,.25,.21,-.3)],[(.077,392,.32),(.149,587.33,.21)])
    effect('document-open',.65,[(.46,184,.32)],[(0,.32,.54,-.48),(.13,.39,.58,.41),(.39,.21,.3,.1)])
    effect('end-turn',.91,[(.38,118,1),(.407,264,.54),(.59,172,.27)],[(0,.4,.41,.24),(.44,.37,.31,-.32)])
    effect('crisis-alert',1.38,[(0,137,.43)],[],[(0,220,.68),(.028,329.63,.23),(.37,233.08,.66),(.4,146.83,.54)])
    score('title-theme',36,[38,34,41,36,31,38],
          [[(.12,62),(.36,69),(.61,65),(.82,64)],[(.08,60),(.49,57)],[(.04,62),(.29,65),(.6,67)],[(.14,64),(.55,60)],[(.16,58),(.39,57),(.68,52)],[(.02,50),(.08,62)]],1)
    score('the-long-road',96,[38,38,34,36,38,41,36,31,34,36,33,38],
          [[(.24,57),(.57,65),(.85,64),(1.18,62)],[(.63,53),(1.1,60)],[(.16,62),(.55,57),(1.17,52)]],2)
    score('after-the-vote',108,[33,36,38,31,33,29,36,38,34,31,33,33],
          [[(.23,52),(.54,60),(.9,59),(1.34,55)],[(.47,57),(.73,53),(1.31,52)],[(.34,48),(.72,55),(1.55,62)],[(.52,58),(.88,57)]],3)
