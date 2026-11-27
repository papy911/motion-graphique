# Studio Motion-Graphique

Moteur local de production vidéo **Mixed-Media Éditorial** (Canvas / Three.js + Playwright + FFmpeg) en Full HD (`60` / `120 fps`, `CRF ≤ 16`).

## Arborescence du workspace

```text
motion-graphique/
├── assets/                 # Ressources partagées (images, polices, musiques, SFX, textures)
│   ├── images/cutouts/     # Poses d'avatar détourées
│   ├── images/generated/   # Illustrations générées réutilisables
│   ├── sfx/                # Vrais bruitages synchronisés (+ _index.json)
│   └── _upstream_demo/     # Anciennes images de démo archivées
├── config/                 # Configuration globale (style.json, render.json, audio.json)
├── docs/                   # STYLE_GUIDE.md, WORKFLOW.md, REMIX_WORKFLOW.md, COMPONENTS.md
├── input/                  # Fichiers fournis par l'utilisateur (voiceovers/, raw_videos/, scripts/, brand/)
├── projects/               # Un dossier par vidéo : YYYY-MM-DD_<slug>/
│   ├── 2026-11-23_3_erreurs_ia_16x9/
│   ├── 2026-11-23_explore_ia_omar/
│   └── 2026-11-23_vitrine_5_styles/
├── references/             # Vidéos et images de référence + _analysis/
├── renders/
│   ├── final/              # Dernier MP4 validé par projet
│   ├── previews/           # Planches-contact d'aperçu
│   └── archive/            # Anciennes itérations (v1..v3, anciens aperçus)
├── scripts/                # Utilitaires CLI (new-project.mjs, preview.mjs, clean.mjs, doctor.mjs)
├── src/
│   ├── engine/             # easings.js (spring, posterizeTime, courbes), timeline.js
│   ├── components/         # Composants visuels réutilisables (mixedMedia.js)
│   ├── effects/            # Post-traitement (postfx.js)
│   ├── pipeline/           # audio.mjs, qa.mjs, remix.mjs
│   ├── scenes/             # Chargeur générique loader.html
│   ├── _legacy/            # Anciens scripts monolithiques archivés
│   └── render.js           # Rendu parallèle Playwright → FFmpeg
└── tests/                  # Tests unitaires (node --test)
```

## Commandes principales

| Commande | Rôle |
|---|---|
| `npm run new -- mon_sujet` | Crée `projects/YYYY-MM-DD_mon_sujet/` (`brief.json`, `storyboard.md`, `scene.html`, `audio/`) |
| `npm run preview -- --scene projects/.../scene.html --duration 24` | Génère une planche-contact rapide avant rendu final |
| `npm run render -- --scene projects/.../scene.html --width 1920 --height 1080 --fps 60 --duration 24 --final renders/final/sortie.mp4` | Rendu final Full HD |
| `npm run qa -- renders/final/sortie.mp4` | Vérifie résolution, FPS, codec et loudness |
| `npm run clean` | Vide `cache/frames/`, `cache/preview/`, `logs/` et `debug.log` |
| `npm run doctor` | Vérifie Node, FFmpeg, Playwright et les dossiers requis |
| `npm test` | Exécute les tests unitaires du moteur |
