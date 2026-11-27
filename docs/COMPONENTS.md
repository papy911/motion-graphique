# Catalogue des Composants (`src/components/mixedMedia.js` & `src/effects/postfx.js`)

| Composant | Rôle | Paramètres principaux |
|---|---|---|
| `drawPaperBackground` | Fond texturé papier / grille / feutre / tapisserie | `variant` (`paperCream`, `newsprint`, `darkGrid`, `blueFelt`, `crimsonWallpaper`) |
| `drawTornPaperEdge` | Feuille/encart à bords déchirés | `x, y, w, h, seed, fill` |
| `drawTape` | Ruban de scotch translucide incliné | `x, y, angle, w, h, color` |
| `drawClothesLine` | Ficelle suspendue animée | `W, y, sway` |
| `drawPolaroid` | Photo Polaroid + légende serif + pince | `x, y, w, h, rot, img, label, hasPin` |
| `drawGoldFrame` | Cadre doré suspendu | `x, y, w, h, img` |
| `drawHangingLamp` | Ampoule suspendue avec cône de lumière chaude | `x, y, sway` |
| `drawFormSheet` | Fiche imprimée / dossier | `x, y, w, h, rot, title` |
| `drawPencil` | Crayon posé en diagonale | `x, y, rot, len` |
| `drawNotebook` | Bloc-notes à spirale avec puces animées | `x, y, w, h, items, progress` |
| `drawKineticText` | Texte géant + option contour hachuré (`hatched`) | `text, x, y, size, progress, opts` |
| `drawStampText` | Tampon rouge incliné avec impact | `text, x, y, progress, angle` |
| `drawBrushNumber` | Chiffre peint style pinceau | `numStr, x, y, size, color` |
| `drawCaptions` | Sous-titres dans les zones de sécurité 9:16 | `W, H, text` |
| `drawCutout` | Sujet détouré avec ombre portée | `img, x, y, h, progress, flipX` |
| `drawFilmGrain` / `drawVignette` / `drawPeepholeVignette` / `drawLensFlare` / `drawFlash` / `drawGlitchSlices` | Post-traitement film & transitions | `intensity`, `radius`, `opacity` |
