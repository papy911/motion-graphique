# STYLE GUIDE — Mixed-Media Éditorial (Verrouillé)

Ce document définit l'identité visuelle et rythmique obligatoire pour toutes les vidéos du workspace (issue des 7 références dans `references/ref_01.jpg` à `ref_07.jpg`).

## 1. Format & Cadence
- **Format :** Vertical `9:16` (`1080×1920`), qualité minimale **Full HD** (`CRF ≤ 16`, `yuv420p`, `faststart`).
- **Fluidité :** `60 fps` ou `120 fps` uniquement (jamais `30 fps` en rendu final).
- **Rythme :** Changement visuel toutes les **1 à 3 secondes**, un seul message par plan, zéro plan statique (micro-mouvement permanent `100% → 107%`, dérive caméra ou balancement).
- **Zones de sécurité (9:16) :** Haut `220 px`, bas `420 px`, droite `140 px`, gauche `60 px`.

## 2. Direction Artistique « Mixed-Media Éditorial »
- **Fonds texturés réels :**
  - Papier froissé / déchiré crème (`#EAE6DD` / `#D8D2C5`) + bouts de papier journal (`#DFDBD2`).
  - Grille sombre bleu nuit (`#1C2128`) pour les plans analytiques/polaroïds.
  - Feutre bleu (`#1E4D7B`) pour les fiches/formulaires avec crayon.
  - Tapisserie rouge sombre (`#5E0E14`) pour les scènes dramatiques avec cadre doré et ampoule.
- **Éléments physiques récurrents :**
  - Polaroïds suspendus sur ficelle avec pince et balancement doux.
  - Scotch jaune translucide (`Tape`), bords déchirés (`TornPaperEdge`), ciseaux (`Scissors`), bande de pellicule (`FilmStrip`), crayon (`Pencil`), bloc-notes à spirale (`Notebook`).
  - Cadre doré suspendu (`GoldFrame`) sous ampoule chaude (`HangingLamp`) + silhouettes noires au premier plan.
- **Traitement d'image :**
  - Halftone, gravure/stipple N&B, grain film (`8 %`), vignettage (`35 %`), léger flare/glow sur les accroches, plan POV judas circulaire (`PeepholeVignette`).
  - **Un seul accent fort** par scène (souvent rouge `#D6000D` pour tampons `StampText`, cercles, alertes ; ou jaune `#F2C94C` pour le scotch/surlignage).
  - *Note :* Ne jamais copier les visages réels des références ; utiliser vos propres visuels ou l'avatar du projet selon le brief.

## 3. Typographie Cinétique & Sous-titres
- **Polices (3 max) :**
  1. Display gras (`Arial Black` / `Impact`) pour les mots-clés XXL (majuscules, ombre portée, ou contour hachuré/dessiné type `13 YEARS`).
  2. Serif éditorial (`Georgia`) pour les accroches narratives et citations (`Then one more`).
  3. Sans-serif propre (`Segoe UI` / `Inter`) pour les sous-titres.
- **Sous-titres (`Captions`) :** Mot par mot en bas dans la zone de sécurité, pastille sombre arrondie semi-opaque, mot actif accentué.
- **Profondeur :** Mots fantômes (`GhostWords`) en arrière-plan, chiffres peints (`BrushNumber`), compteurs animés (`Counter`).

## 4. Mouvement & Transitions
- **Easings obligatoires :** `easeOutExpo`, `easeOutBack` (overshoot léger), `easeInOutCubic` — **jamais linéaire**.
- **Transitions :** Déchirure de papier (`PaperTear`), flash lumineux court, glissement rapide, glitch/scan, whip pan.

## 5. Audio & Sound Design
- **Voix off :** Fournie par vous (jamais de voix IA).
- **SFX :** Uniquement de vrais enregistrements pro (`assets/sfx/`), synchronisés à ±1 frame sur chaque coupe, tampon, flash, déchirure, écriture.
- **Mixage :** Voix > SFX > musique (ducking `-10 dB`), normalisé à **`-14 LUFS / -1.5 dBTP`**, AAC `320 kbps` `48 kHz`.

## 6. Synthèse des 5 Vidéos de Référence (`references/ref_vid_01..05.mp4`)
- **Rythme 120 fps (`ref_vid_02`):** Coupes ultra-rapides (`0,8–1,5 s`), fonds crème/blanc cassé avec formes géométriques rouges franches, typographie géante fantôme en arrière-plan (`GhostWords`), texte mixte gras/fin serré.
- **Bento-Grid UI (`ref_vid_03`):** Fond gris clair lumineux, widgets noirs & blancs aux coins arrondis avec compteurs animés et mouvements de caméra fluides d'une tuile à l'autre.
- **Clean Cream & Serif (`ref_vid_04`):** Papier crème minimaliste, micro-repères HUD dans les coins, duo serif italique + sans-serif gras, gros compteurs (`353+`), flou directionnel sur les zooms.
- **Prompt-to-UI (`ref_vid_05`):** Boutons pilules interactifs avec curseur cliquant, barre de prompt animée, carte UI inclinée en 3D qui change de couleur.

## 7. Techniques Pro Web Intégrées (Recherche En Ligne)
- **Stop-Motion Hybride (`posterizeTime`) :** Garder la caméra et l'UI à `60/120 fps`, tout en cadencant les collages papier, découpes et hachures à `12 fps` (`posterizeTime(t, 12)`) pour un rendu tactile authentique.
- **Bento Stagger & Physique Ressort :** Décalage chorégraphié de `40–80 ms` entre cartes (`spring(t, 300, 22)`), les grandes tuiles ayant plus d'inertie que les petites.
- **Grille Suisse + Chaos Organique :** Alignement strict sur grille éditoriale, volontairement perturbé par des flèches/cercles tracés à la main et des ombres portées nettes entre couches papier.
- **Boucle Parfaite (Seamless Loop) :** En option sur les Reels courts, raccorder la dernière frame à la première pour maximiser la rétention.
