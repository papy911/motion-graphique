---
trigger: always_on
---

# Règle de Style Vidéo — Mixed-Media Éditorial

Toutes les vidéos de ce workspace doivent respecter [docs/STYLE_GUIDE.md](../../docs/STYLE_GUIDE.md) et `config/*.json` :

1. **Questions obligatoires** avant toute génération : Type (Motion / Remix), Format (`9:16`, `16:9`, `1:1`, `4:5`), Fluidité (`60` ou `120 fps`), Durée, Sujet/script, Voix (fournie / à enregistrer / sous-titres), Musique, Sous-titres, Illustrations, Fichiers d'entrée.
2. **Qualité & Fluidité :** Full HD minimum (`1080×1920` en 9:16), `60` ou `120 fps` uniquement (jamais `30 fps` en rendu final), `CRF ≤ 16`, `yuv420p`, `faststart`.
3. **Style « Mixed-Media Éditorial » :** Fonds papier froissé/journal/grille sombre/feutre bleu/tapisserie rouge, polaroïds sur ficelle, cadre doré sous ampoule, scotch, ciseaux, fiches, crayon, halftone, grain film, texte cinétique contour hachuré, tampons rouges, sous-titres en bas dans les zones de sécurité. Abandonner l'ancien style HUD futuriste noir/rouge/tesseract 4D sauf demande explicite.
4. **Audio :** Voix off fournie par l'utilisateur (jamais de voix IA). Vrais SFX enregistrés (`assets/sfx/`) synchronisés à `timeline.json` (jamais de bruitage procédural), mixage `-14 LUFS / -1.5 dBTP`. Jamais de vidéo finale silencieuse sauf demande explicite.
5. **Processus :** Aperçu (planche-contact + extrait) validé avant rendu final, puis QA automatique (`npm run qa`).
