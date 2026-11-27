Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('Microsoft Hortense Desktop')
$s.Rate = 1
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_1.wav')
$s.Speak('Tu peux créer ça, sans même être motion designer ? Regarde bien ce qui va suivre.')
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_2.wav')
$s.Speak('Des textes qui explosent, des objets en 3D, des transitions fluides et un montage dynamique. Tout ce que tu vois ici a été généré par du code et de l''intelligence artificielle.')
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_3.wav')
$s.Speak('Et le plus fou ? Ton propre avatar devient le personnage principal de ta vidéo. Autour de lui, des fenêtres, des scripts et des décors virtuels prennent vie.')
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_4.wav')
$s.Speak('Tout part d''un simple prompt. L''intelligence artificielle transforme ton idée en animation, et démultiplie ta créativité.')
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_5.wav')
$s.Speak('Il suffit de trois choses : apprendre, expérimenter, et créer.')
$s.SetOutputToWaveFile('C:\Users\pc\Desktop\motion-graphique\projects\2026-11-23_explore_ia_omar\vo_clips\line_6.wav')
$s.Speak('Ce n''est que le début. Explore l''IA avec Omar.')
$s.Dispose()