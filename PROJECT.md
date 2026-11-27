# PROJECT — Studio Motion-Graphique

- **Répertoire des projets :** `projects/<YYYY-MM-DD_slug>/` (créer avec `npm run new -- <slug>`)
- **Dernier projet livré :** `projects/2026-11-24_dgpsn_plateforme/` → `renders/final/2026-11-24_dgpsn_plateforme_v2_60fps.mp4`
- **Référence de style :** [docs/STYLE_GUIDE.md](docs/STYLE_GUIDE.md) et [config/style.json](config/style.json)
- **Qualité cible :** Full HD (`1080×1920` en 9:16 ou `1920×1080` en 16:9), `60` ou `120 fps`, `CRF ≤ 16`, `yuv420p`, `faststart`
- **Audio :** Voix off utilisateur dans `input/voiceovers/` (ou rendu silencieux si demandé) + SFX réels dans `assets/sfx/` (`-14 LUFS`)
