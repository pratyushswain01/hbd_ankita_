"""Regenerates the original placeholder artwork and music-box tune."""
import math, struct, subprocess, wave, os, tempfile
colors = [("#f7c6dd","#bda0ee"),("#cdb8f5","#b9d8ff"),("#ffd9c7","#f2a7c8"),("#b9d8ff","#d9c8ff"),("#f3d1f4","#e8b4a2"),("#ffe7b0","#ffb3d1")]
for i,(a,b) in enumerate(colors,1):
    open(f"private/photos/placeholder-{i}.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><circle cx="300" cy="100" r="40" fill="#fffaf0" opacity=".85"/><path d="M0 500V390q100-60 200-10t200-20v140z" fill="#6f4fa8" opacity=".45"/><g fill="#2c1654" text-anchor="middle" font-family="Georgia,serif"><text x="200" y="235" font-size="34">Photo {i}</text><text x="200" y="272" font-size="17">PLACEHOLDER</text><text x="200" y="300" font-size="15">add your own picture here</text></g></svg>''')
# Original waltz in C major, synthesised from scratch
N = dict(C3=130.81,F3=174.61,G3=196.0,A2=110.0,C5=523.25,D5=587.33,E5=659.25,F5=698.46,G5=783.99,A5=880.0,B4=493.88,C6=1046.5,A4=440.0,G4=392.0,E4=329.63)
bars = [("C3","E5 G5 C6"),("A2","B4 C5 E5"),("F3","A4 C5 F5"),("G3","D5 G5 F5"),("C3","E5 D5 C5"),("A2","C5 E5 A5"),("F3","G5 F5 D5"),("G3","B4 D5 G5"),
        ("F3","A5 G5 F5"),("C3","G5 E5 C5"),("F3","F5 E5 D5"),("G3","E5 D5 B4"),("A2","C5 E5 A5"),("F3","A5 F5 C5"),("G3","D5 B4 G4"),("C3","C5 E4 C5")]
sr, beat = 44100, 0.52
buf = [0.0]*int(sr*(len(bars)*3*beat+2))
def tone(f, start, amp, dur=2.0):
    s = int(start*sr)
    for n in range(int(dur*sr)):
        if s+n >= len(buf): break
        t = n/sr
        env = min(1, t/0.006)*math.exp(-t*2.6)
        buf[s+n] += amp*env*(math.sin(2*math.pi*f*t)+0.28*math.sin(4*math.pi*f*t)+0.1*math.sin(2*math.pi*f*3.01*t))
for i,(bass,mel) in enumerate(bars):
    t0 = i*3*beat
    tone(N[bass], t0, 0.22, 2.4)
    tone(N[bass]*2, t0+beat, 0.07); tone(N[bass]*3, t0+2*beat, 0.07)
    for j,m in enumerate(mel.split()): tone(N[m], t0+j*beat, 0.25)
peak = max(map(abs, buf))
tmp = os.path.join(tempfile.mkdtemp(), "s.wav")
with wave.open(tmp,"wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(b"".join(struct.pack("<h", int(v/peak*24000)) for v in buf))
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",tmp,"-af","aecho=0.8:0.6:120:0.25","-b:a","128k","public/music/our-song.mp3"],check=True)
