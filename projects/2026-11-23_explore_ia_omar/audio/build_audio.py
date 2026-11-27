import asyncio
import math
import os
import struct
import subprocess
import wave
import edge_tts

FFMPEG = r"C:\Users\pc\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe"
if not os.path.exists(FFMPEG):
    FFMPEG = "ffmpeg"

VOICE = "fr-FR-HenriNeural"
LINES = [
    (0.4, "Tu peux créer ça… sans même être motion designer ? Regarde bien ce qui va suivre."),
    (8.3, "Des textes qui explosent, des objets en trois D, des transitions fluides et un montage dynamique. Tout ce que tu vois ici a été généré par du code et de l'intelligence artificielle."),
    (20.3, "Et le plus fou ? Ton propre avatar devient le personnage principal de ta vidéo. Autour de lui, des fenêtres, des scripts et des décors virtuels prennent vie."),
    (32.3, "Tout part d'un simple prompt. L'intelligence artificielle transforme ton idée en animation, et démultiplie ta créativité."),
    (44.3, "Il suffit de trois choses : apprendre, expérimenter, et créer."),
    (54.2, "Ce n'est que le début. Explore l'I-A avec Omar.")
]

OUT_DIR = "projects/2026-11-23_explore_ia_omar"
os.makedirs(f"{OUT_DIR}/vo_clips_v2", exist_ok=True)

async def synth_vo():
    for i, (_, txt) in enumerate(LINES, 1):
        p = f"{OUT_DIR}/vo_clips_v2/line_{i}.mp3"
        comm = edge_tts.Communicate(txt, VOICE, rate="+6%")
        await comm.save(p)
        print(f"VO v2 line {i} saved (fr-FR-HenriNeural)")

asyncio.run(synth_vo())

# Subtle cinematic electronic pad + transition impacts (48kHz stereo WAV, 62s)
SR = 48000
DUR = 62.0
N = int(SR * DUR)
samples_l = [0.0] * N
samples_r = [0.0] * N

chords = [
    (0.0, 20.0, [55.0, 110.0, 164.81, 220.0]),
    (20.0, 44.0, [65.41, 130.81, 196.0, 261.63]),
    (44.0, 62.0, [73.42, 146.83, 220.0, 293.66])
]
for t0, t1, freqs in chords:
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR))
    for i in range(i0, i1):
        t = i / SR
        fade = min(1.0, (t - t0) / 1.5, (t1 - t) / 1.5)
        pulse = 0.65 + 0.35 * math.sin(2 * math.pi * 1.5 * t)
        val = sum(math.sin(2 * math.pi * f * t) for f in freqs) / len(freqs)
        val *= 0.075 * fade * pulse
        samples_l[i] += val
        samples_r[i] += val

for t_hit in [0.05, 8.0, 20.0, 32.0, 44.0, 54.0]:
    s0 = int(t_hit * SR)
    dur_hit = int(0.65 * SR)
    phase = 0.0
    for k in range(dur_hit):
        if s0 + k >= N:
            break
        p = k / dur_hit
        freq = 125.0 - 85.0 * p
        phase += 2 * math.pi * freq / SR
        env = math.sin(min(1.0, p * 16) * math.pi * 0.5) * ((1.0 - p) ** 2.2)
        v = math.sin(phase) * env * 0.30
        samples_l[s0 + k] += v
        samples_r[s0 + k] += v

bed_wav = f"{OUT_DIR}/bed_v2.wav"
with wave.open(bed_wav, "w") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    frames = bytearray()
    for i in range(N):
        l = max(-1.0, min(1.0, samples_l[i]))
        r = max(-1.0, min(1.0, samples_r[i]))
        frames += struct.pack("<hh", int(l * 32767), int(r * 32767))
    wf.writeframes(frames)

inputs = ["-i", bed_wav]
filters = ["[0:a]volume=0.75[bed]"]
vo_labels = []
for i, (t_sec, _) in enumerate(LINES, 1):
    inputs.extend(["-i", f"{OUT_DIR}/vo_clips_v2/line_{i}.mp3"])
    ms = int(t_sec * 1000)
    filters.append(f"[{i}:a]adelay={ms}|{ms},volume=1.45[v{i}]")
    vo_labels.append(f"[v{i}]")

fc = ";".join(filters) + f";{''.join(vo_labels)}amix=inputs={len(LINES)}:normalize=0[vo];[bed][vo]amix=inputs=2:normalize=0,apad=whole_dur=62,loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
mix_wav = f"{OUT_DIR}/audio_mix_v2.wav"
subprocess.run([FFMPEG, "-y", *inputs, "-filter_complex", fc, "-map", "[aout]", "-ar", "48000", "-ac", "2", mix_wav], check=True)
print("Audio mix v2 ready:", mix_wav)
