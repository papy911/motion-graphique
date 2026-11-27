# REMIX WORKFLOW — Montage Pro de Vidéos Filmées (Type B)

Ce document complète [WORKFLOW.md](./WORKFLOW.md) pour le traitement de vos vidéos filmées face caméra (`input/raw_videos/`).

## Les 7 étapes du montage Type B
1. **Nettoyage audio** : débruitage (`afftdn`), EQ voix, de-esser, compression et normalisation à **`-14 LUFS / -1.5 dBTP`** via FFmpeg.
2. **Coupes intelligentes (avec validation)** :
   - Transcription mot à mot (`faster-whisper`) avec détection des silences, « euh », faux départs et phrases répétées.
   - Conservation d'une **micro-respiration de 100 à 200 ms** entre les phrases (jamais robotique).
   - **Mot-code de tournage** (ex. `« coupe »`) : la prise ratée précédant le mot-code est automatiquement marquée pour suppression.
   - Liste des coupes + texte des sous-titres présentés pour validation avant application.
3. **Rythme de l'image** : jump cuts avec alternance de zooms (`100 %` ↔ `110–115 %`), aucune image fixe > 2–3 s, accroche forte dans les 3 premières secondes.
4. **Mapping « Phrase → Visuel »** :
   - Chiffre → `Counter` animé
   - Durée ou date → `KineticText` avec contour hachuré
   - Refus ou échec → `StampText` rouge incliné
   - Liste → `Notebook` avec puces animées
   - Comparaison → `SplitGrid`
   - Événement → `Polaroid` ou `GoldFrame`
   - Sous-titres mot par mot avec accent rouge sur le mot actif (`Captions`).
5. **Détourage & Collage** : sujet détouré sur fonds papier/polaroïds, texte pouvant passer derrière le sujet, alternance plein écran / collage.
6. **Amélioration image** : étalonnage cohérent, stabilisation légère, interpolation `30 → 60/120 fps` (`minterpolate` / RIFE).
7. **Sound design & Musique** : vrais SFX (`assets/sfx/`) synchronisés sur chaque coupe/effet, ducking musique sous la voix.

## Presets d'intensité & Ajouts pro
- **Presets d'intensité** (`config/style.json` → `intensityPresets`) : `calme`, `dynamique` (défaut), `ultra_rapide`.
- **Multi-formats** : export possible d'un même montage en `9:16`, `1:1` et `16:9` avec recadrage sur le visage.
- **Variantes d'accroche** : 2 à 3 variantes des 3 premières secondes sur demande.
- **Pack de publication** : titre, description, hashtags et miniature.
- **Non destructif & Mode lot** : piloté par `timeline.json` ; traitement en série de plusieurs vidéos dans `projects/`.
