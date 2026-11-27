import asyncio
import os
import subprocess
import edge_tts

FFMPEG = r"C:\Users\pc\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe"
if not os.path.exists(FFMPEG):
    FFMPEG = "ffmpeg"

LINES = [
    (0.4, "Ne raconte pas tout à ton intelligence artificielle. Chaque message personnel que tu envoies reste une trace."),
    (9.4, "Elle te rassure, elle semble t'écouter sans aucun jugement… mais a-t-elle toujours raison ?"),
    (18.4, "Quand tu lui confies un problème, elle te répond souvent que tu as raison. Un miroir qui te confirme, sans recul critique."),
    (27.4, "Mots de passe, documents d'identité, informations médicales, conversations intimes et secrets. Protège tes données, protège ta vie privée."),
    (36.4, "Garde le contrôle sur tes paramètres de confidentialité. Utilise l'IA comme un outil, mais garde toujours ton esprit critique."),
    (45.4, "N'oublie jamais : l'intelligence artificielle n'est pas ton psychologue.")
]

VOICE = "fr-FR-HenriNeural"

async def synth_all():
    os.makedirs("cache/vo", exist_ok=True)
    os.makedirs("assets/vo", exist_ok=True)
    for idx, (_, text) in enumerate(LINES, 1):
        out_mp3 = f"cache/vo/line_{idx}.mp3"
        comm = edge_tts.Communicate(text, VOICE, rate="+4%")
        await comm.save(out_mp3)
        print(f"Synthesized {out_mp3}")

asyncio.run(synth_all())

# Mix all 6 lines at their exact scene timestamps onto a 54s track + loudnorm -14 LUFS
inputs = []
filters = []
labels = []
for idx, (t_sec, _) in enumerate(LINES, 1):
    inputs.extend(["-i", f"cache/vo/line_{idx}.mp3"])
    ms = int(t_sec * 1000)
    filters.append(f"[{idx-1}:a]adelay={ms}|{ms}[a{idx}]")
    labels.append(f"[a{idx}]")

filter_complex = ";".join(filters) + f";{''.join(labels)}amix=inputs={len(LINES)}:normalize=0,apad=whole_dur=54,loudnorm=I=-14:TP=-1.5:LRA=11[aout]"

subprocess.run([
    FFMPEG, "-y",
    *inputs,
    "-filter_complex", filter_complex,
    "-map", "[aout]",
    "-ar", "48000", "-ac", "2",
    "assets/vo/vo_v7.wav"
], check=True)

# Mux with existing 120fps v7 video without re-encoding video
subprocess.run([
    FFMPEG, "-y",
    "-i", "renders/final/ia_vie_privee_v7_120fps.mp4",
    "-i", "assets/vo/vo_v7.wav",
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k",
    "-shortest",
    "-movflags", "+faststart",
    "renders/final/ia_vie_privee_v7_voix_120fps.mp4"
], check=True)

print("Done: renders/final/ia_vie_privee_v7_voix_120fps.mp4")
