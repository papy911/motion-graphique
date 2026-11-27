# WORKFLOW — Processus par Vidéo

1. **Questions obligatoires** (format, fps 60/120, durée, sujet, voix fournie/à enregistrer/sous-titres, musique, sous-titres, illustrations, fichiers d'entrée) → enregistrées dans `projects/YYYY-MM-DD_nom/brief.json`.
2. **Analyse** : transcription mot par mot, découpe en idées, mots-clés, beats musicaux.
3. **Storyboard** (`storyboard.json`) : plans de 1–3 s, chaque phrase illustrée par un visuel.
4. **Assets** : images cohérentes, détourages, vrais SFX (`assets/sfx/`), consignés dans `docs/LICENSES_LOG.md`.
5. **Timeline** (`timeline.json`) : source de vérité unique pour le rendu visuel et le mixeur audio.
6. **Preview** : planches-contact (`npm run preview`) + court extrait vidéo → validation utilisateur.
7. **Rendu final** (`npm run render`) : Full HD+ 60/120 fps, `CRF ≤ 16`, mixage `-14 LUFS`.
8. **QA automatique** (`npm run qa`) : vérification résolution, fps, zones de sécurité, audio, licences.
9. **Livraison** : `renders/final/YYYY-MM-DD_nom_v<N>_<fps>fps.mp4` + mise à jour `PROGRESS.md` et `LOG.md`.
