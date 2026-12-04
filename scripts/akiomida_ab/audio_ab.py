#!/usr/bin/env python3
"""AUDIO SERI AKIOMIDA (pengenalan bilangan, 3 part <=170s): pad ceria,
arpeggio kalimba, pop per chara, swell kartu babak, bed ducking -55%
saat bicara. Waktu dari p{N}/timing.json (TM), voice dari
/tmp/voice_pb/p{N}/. Output: /tmp/render/audio.wav (= TM.dur)."""
import argparse
import json
import subprocess
import wave
from pathlib import Path

import numpy as np

SR = 44100
HERE = Path(__file__).parent
C3, E3, G3 = 130.81, 164.81, 196.00
A2, C4, D3 = 110.00, 261.63, 146.83
F3 = 174.61

PART_AUDIO = {
    1: dict(seg=[(None, None, (C3, E3, G3))], nol=None, lagu=None,
            tantangan=None, cinta=None),
    2: dict(seg=[("start", "ma", (C3, E3, G3)),
                 ("ma1", "quiz", (F3, A2, C4)),
                 ("quiz", "dur", (C3, E3, G3))],
            nol=None, lagu=None, tantangan=None, cinta=None),
    3: dict(seg=[("start", "quiz", (F3, A2, C4)),
                 ("quiz", "dur", (C3, E3, G3))],
            nol=None, lagu=0, tantangan=4, cinta=3),
}


def build(part):
    import sys
    sys.path.insert(0, str(HERE))
    from voice_ab import PART_LINES
    TM = json.loads((HERE / f"p{part}" / "timing.json").read_text())
    Path("/tmp/render").mkdir(parents=True, exist_ok=True)
    DUR = float(TM["dur"])
    N = int(SR * DUR)
    OUT = "/tmp/render/audio.wav"
    VDIR = Path("/tmp/voice_ab") / f"p{part}"
    VOFF = float(TM["voff"])
    rng = np.random.default_rng(20261128)
    mixL = np.zeros(N, dtype=np.float32)
    mixR = np.zeros(N, dtype=np.float32)
    vocL = np.zeros(N, dtype=np.float32)
    vocR = np.zeros(N, dtype=np.float32)

    def add(t0, sig, pan=0.0, gain=1.0):
        i0 = int(t0 * SR)
        if i0 >= N:
            return
        n = min(len(sig), N - i0)
        gl = gain * np.sqrt(0.5 * (1 - pan))
        gr = gain * np.sqrt(0.5 * (1 + pan))
        mixL[i0:i0 + n] += sig[:n] * gl
        mixR[i0:i0 + n] += sig[:n] * gr

    def addv(t0, sig, gain=1.0):
        i0 = int(t0 * SR)
        if i0 >= N:
            return
        n = min(len(sig), N - i0)
        vocL[i0:i0 + n] += sig[:n] * gain
        vocR[i0:i0 + n] += sig[:n] * gain

    def env_ad(n, a, d):
        t = np.arange(n) / SR
        e = np.minimum(t / max(a, 1e-4), 1.0) * np.exp(
            -np.maximum(t - a, 0) / d)
        return e

    def sine(f, dur, a=0.005, d=0.25, harm=(1.0,)):
        n = int(dur * SR)
        t = np.arange(n) / SR
        sig = np.zeros(n)
        for i, amp in enumerate(harm):
            sig += amp * np.sin(2 * np.pi * f * (i + 1) * t)
        return sig * env_ad(n, a, d)

    def noise_band(dur, f_lo, f_hi, tilt=1.0):
        n = int(dur * SR)
        x = rng.standard_normal(n).astype(np.float32)
        X = np.fft.rfft(x)
        fr = np.fft.rfftfreq(n, 1 / SR)
        mask = np.exp(-0.5 * ((fr - (f_lo + f_hi) / 2) /
                              ((f_hi - f_lo) / 2.2)) ** 2)
        X *= mask
        y = np.fft.irfft(X, n).astype(np.float32)
        y /= (np.max(np.abs(y)) + 1e-9)
        hann = np.hanning(n).astype(np.float32)
        return y * hann * tilt

    def whoosh(dur=0.85, up=True, level=0.06):
        n = int(dur * SR)
        x = rng.standard_normal(n)
        X = np.fft.rfft(x)
        fr = np.fft.rfftfreq(n, 1 / SR)
        mask = np.exp(-0.5 * ((fr - 1000) / 900) ** 2)
        y = np.fft.irfft(X * mask, n)
        y /= (np.max(np.abs(y)) + 1e-9)
        t = np.linspace(0, 1, n)
        ts = t ** 1.7 if up else 1 - (1 - t) ** 1.7
        y = y.astype(np.float32)
        hann = (np.sin(np.pi * t) ** 1.6).astype(np.float32)
        return y * hann * level

    def tick(f=900.0, level=0.05):
        s = sine(f, 0.07, a=0.002, d=0.02, harm=(1.0, 0.3))
        return s / (np.max(np.abs(s)) + 1e-9) * level

    def chime(f=880.0, level=0.08):
        return sine(f, 1.6, a=0.002, d=0.5, harm=(1.0, 0.45, 0.18)) * level

    def pop(f, level=0.085):
        s1 = sine(f, 0.05, a=0.003, d=0.022, harm=(1.0, 0.25))
        s2 = sine(f * 1.33, 0.10, a=0.003, d=0.04, harm=(1.0, 0.22))
        out = np.zeros(len(s1) + len(s2))
        out[: len(s1)] += s1
        out[len(s1):] += s2
        return out / (np.max(np.abs(out)) + 1e-9) * level

    def swell(f=87.31, level=0.10):
        n = int(1.4 * SR)
        t = np.arange(n) / SR
        e = np.sin(np.pi * t / 1.4) ** 1.4
        s = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2 * t)
        return s * e * level

    M = TM["m"]
    DIV = [d[0] for d in TM["div"]]
    FLASH = TM["flash"]
    QUIZ = TM["quiz"]
    END = TM["end"]
    MA = TM["ma"]
    f2t0 = QUIZ[0]
    cfg = PART_AUDIO[part]

    anchors = dict(start=0.0, ma=MA[0] if MA[0] >= 0 else f2t0,
                   ma1=MA[1] if MA[1] >= 0 else f2t0, quiz=f2t0, dur=DUR)
    segs = []
    for (lo_k, hi_k, notes) in cfg["seg"]:
        lo = anchors[lo_k] if lo_k else 0.0
        hi = anchors[hi_k] if hi_k else DUR
        if hi - lo < 0.5:
            continue
        segs.append((lo, hi, notes))
    for (t0, t1, notes) in segs:
        dur = max(t1 - t0 + 1.0, 1.5)
        n = int(dur * SR)
        t = np.arange(n) / SR
        e = np.ones(n)
        atk = int(1.0 * SR)
        rel = int(1.2 * SR)
        e[:atk] = np.linspace(0, 1, atk)
        e[-rel:] *= np.linspace(1, 0, rel)
        e *= np.minimum(t / dur * 3 + 0.15, 1.0)
        for f in notes:
            for det, side in ((0.9985, "L"), (1.0015, "R")):
                sig = np.zeros(n)
                for i, amp in ((0, 1.0), (1, 0.32), (2, 0.10)):
                    sig += amp * np.sin(2 * np.pi * f * det *
                                        (i + 1) * t + i * 1.3)
                g = 0.05
                i0 = int(t0 * SR)
                if i0 >= N:
                    continue
                nn = min(n, N - i0)
                if side == "L":
                    mixL[i0:i0 + nn] += sig[:nn] * e[:nn] * g
                else:
                    mixR[i0:i0 + nn] += sig[:nn] * e[:nn] * g
        sub = np.sin(2 * np.pi * notes[0] / 2 * t) * e * 0.07
        add(t0, sub, 0.0)

    C_SCALE = [261.63, 329.63, 392.0, 440.0, 523.25, 659.26]
    D_SCALE = [349.23, 440.0, 523.25, 587.33, 698.46, 783.99]
    step = 0.30
    kk = 0
    for (lo, hi, notes) in segs:
        scale = C_SCALE if notes[0] == C3 else D_SCALE
        tt = lo + 0.4
        while tt < hi - 0.3:
            f = scale[(kk * 2 + (kk % 7)) % len(scale)]
            s = sine(f, 0.28, a=0.004, d=0.16, harm=(1.0, 0.35))
            add(tt, s, 0.35 * np.sin(kk * 1.1), 0.045)
            kk += 1
            tt += step
    for (lo, hi, notes) in segs:
        tt = lo + 0.4
        while tt < hi:
            n = int(0.9 * SR)
            t = np.arange(n) / SR
            s = np.sin(2 * np.pi * 55 * t) * np.exp(-t / 0.28)
            e = min((tt - lo) / 2.0, 1.0)
            add(tt, s * 0.035 * e)
            tt += 2.4

    bed = noise_band(DUR, 700, 2200, tilt=0.55)
    mixL += bed * 0.011
    mixR += np.roll(bed, 900) * 0.011

    WHO = tuple(w for w, _t in PART_LINES[part])
    POP_F = {"BUGU": 880.0, "KIKI": 659.0, "TATA": 587.0,
             "LOLO": 494.0, "BOBI": 392.0, "MOMO": 740.0}
    add(0.35, swell(65.4, 0.12))
    add(0.4, whoosh(0.5, True, 0.035))
    for i, f in enumerate((392.0, 494.0, 587.0)):
        add(0.5 + i * 0.10, tick(f, 0.04))
    I1, I2 = TM["intro"]
    add(I1[0] + 0.35, chime(392.0, 0.055))
    add(I1[0] + 0.85, chime(523.25, 0.05))
    add(I1[1] - 0.55, whoosh(0.45, False, 0.045))
    add(I2[0], swell(87.31, 0.13))
    for f, dt in ((523.25, 0.10), (659.26, 0.38), (783.99, 0.66),
                  (1046.5, 0.94)):
        add(I2[0] + dt, chime(f, 0.05))
    add(I2[1] - 0.3, whoosh(0.4, False, 0.04))
    for i, t0 in enumerate(M):
        who = WHO[i]
        photo = i == 0
        add(t0, pop(POP_F[who], 0.10 if photo else 0.085))
        if photo:
            for j in range(4):
                add(t0 + 0.12 + j * 0.10, tick(700 + j * 60, 0.03))
        if i == cfg["nol"]:
            add(t0, whoosh(0.5, True, 0.05))
            for f, dt in ((523.25, 0.0), (659.26, 0.12), (783.99, 0.24)):
                add(t0 + dt, chime(f, 0.07))
        if i == cfg["lagu"]:
            for j2 in range(5):
                add(t0 + 0.3 + j2 * 0.42, tick(523.25 + j2 * 62, 0.05))
    for ci, t0 in enumerate(DIV):
        if ci == 0:
            continue
        fb = (82.4, 87.3)[ci - 1]
        add(t0, swell(fb, 0.10))
        add(t0 + 0.08, chime(349.23, 0.045))
    for fi, (t0, t1) in enumerate(FLASH):
        add(t0, whoosh(0.5, True, 0.06))
        add(t0 + 0.05, chime((440.0, 494.0, 440.0)[fi], 0.08))
        for i in range(6):
            add(t0 + 0.2 + i * 0.12, tick(560 + i * 46, 0.04))
        add(t0 + 1.0, tick(900, 0.05))
        add(t0 + 1.5, chime(523.25, 0.07))
        add(t1 - 0.4, whoosh(0.35, False, 0.04))
    if MA[0] >= 0:
        add(MA[0] - 0.15, whoosh(0.5, False, 0.05))
        for i in range(4):
            add(MA[0] + i * 0.22, tick(1100, 0.04))
    for (t0, t1, *_x) in TM["bursts"]:
        add(t0 + 0.1, chime(1174.66 if t1 - t0 < 3 else 1046.5, 0.05))
    if cfg["tantangan"] is not None:
        add(M[cfg["tantangan"]] + 0.4, chime(880.0, 0.04))
    if cfg["cinta"] is not None:
        add(M[cfg["cinta"]] + 0.35, chime(523.25, 0.08))
    for sc in TM["posters"]:
        add(sc[0], whoosh(0.5, True, 0.05))
        add(sc[0] + 0.05, chime(659.26, 0.07))
        add(sc[1] - 0.45, whoosh(0.4, False, 0.04))
    add(QUIZ[0], whoosh(0.6, True, 0.05))
    add(QUIZ[0] + 0.05, tick(880, 0.05))
    for i in range(4):
        add(QUIZ[0] + 2.3 + i * 0.16, tick(640 + i * 80, 0.04))
    add(QUIZ[0] + 4.3, chime(587.33, 0.07))
    for i in range(8):
        add(QUIZ[0] + 4.4 + i * 0.1, tick(580 + i * 70, 0.04))
    add(QUIZ[0] + 5.6, tick(760, 0.04))
    add(QUIZ[0] + 5.75, chime(880.0, 0.09))
    add(QUIZ[1], whoosh(0.6, False, 0.04))
    add(END[0] + 0.15, whoosh(0.5, True, 0.03))
    for f, dt in ((349.23, 0.0), (440.0, 0.25), (523.25, 0.5), (698.46, 0.75)):
        add(END[0] + 0.3 + dt, chime(f, 0.065))
    add(END[2] + 0.1, tick(700, 0.04))
    add(END[2] + 0.2, chime(1046.5, 0.05))

    vpeak = 0.0
    for i, who in enumerate(WHO):
        fp = VDIR / f"m{i:02d}.mp3"
        if not fp.exists():
            raise SystemExit(f"klip voice hilang: {fp}")
        raw = subprocess.run(
            ["ffmpeg", "-v", "quiet", "-i", str(fp), "-ar", str(SR),
             "-ac", "2", "-f", "f32le", "-"],
            capture_output=True, check=True).stdout
        sig = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
        sig = sig[: len(sig) // 2 * 2].reshape(-1, 2).mean(axis=1) * \
            np.sqrt(2)
        sig = sig / (np.max(np.abs(sig)) + 1e-9) * 0.42
        addv(M[i] + VOFF, sig, 1.0)
        vpeak = max(vpeak, float(np.max(np.abs(sig))))

    env = np.maximum(np.abs(vocL), np.abs(vocR))
    k = int(0.06 * SR)
    ker = np.ones(k) / k
    env = np.convolve(env, ker, mode="same")
    hi = np.percentile(env[env > 0.01], 90) if np.any(env > 0.01) else 0.05
    env = np.clip(env / max(hi, 0.05), 0, 1)
    duck = 1.0 - 0.55 * env
    mixL *= duck
    mixR *= duck
    mixL += vocL
    mixR += vocR

    mix = np.stack([mixL, mixR])
    mix = np.tanh(mix * 1.25) / 1.25
    peak = np.max(np.abs(mix))
    mix = mix / peak * 0.86
    fi = int(0.25 * SR)
    mix[:, :fi] *= np.linspace(0, 1, fi)
    fo = int(1.0 * SR)
    mix[:, -fo:] *= np.linspace(1, 0, fo) ** 1.4

    data = (mix.T * 32767).astype(np.int16)
    with wave.open(OUT, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(f"audio OK part {part}: {OUT} ({DUR:.1f}s, peak {peak:.2f}, "
          f"voice {len(WHO)} klip mixed, bed ducking -55%)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    build(ap.parse_args().part)
