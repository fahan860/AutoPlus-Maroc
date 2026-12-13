# AUTO+ — Règles du logo

> Version 1.0 · 2026-12-13 · Piste retenue : **C « Quartier »**.
> Fichiers : `docs/brand/assets/logo/` (SVG vectorisés, texte converti en contours, + PNG transparents).

## 1. Le symbole

Quatre pâtés de maisons vus du ciel. Les rues qui les séparent dessinent le « + » **en creux**, et la place centrale accueille un **point safran** : « ton garage est ici ».

- Le « + » n'est jamais dessiné en plein : il naît de l'espace entre les pâtés.
- Le point safran est l'unique accent du symbole. Il disparaît dans les versions monochromes, où la place vide suffit.

### Construction (grille de 120 unités)

| Élément | Valeur |
|---|---|
| Pâté | carré de 40, coins arrondis de 11 |
| Rue (écart entre pâtés) | 16 |
| Place centrale | cercle de rayon 20, découpé dans les pâtés |
| Point | cercle de rayon 8,5 |
| Marge intérieure | 12 |

Icône d'app (tuile de 120) : pâtés de 32, rue de 8, place de rayon 16, point de rayon 7, coins de la tuile 27 (sauf iOS, qui arrondit lui-même).

## 2. Le logotype

- Police : **Bricolage Grotesque ExtraBold (800)**, taille optique 96, approche −2 %.
- Toujours **AUTO+**, en capitales.
- Le « + » prend la couleur d'accent : **terre cuite `#C4553A`** sur fond clair, **safran `#F2A900`** sur fond foncé.

## 3. Versions

| Fichier | Usage |
|---|---|
| `autoplus-horizontal-*` | Version par défaut : en-têtes, site, documents, signature e-mail |
| `autoplus-vertical-*` | Écrans de démarrage, affiches, formats carrés |
| `autoplus-symbole-*` | Avatar des réseaux sociaux, filigrane, petits espaces |
| `autoplus-logotype-*` | Quand le symbole est déjà présent ailleurs sur la page |
| `app-icon/*` | Icônes iOS, Android, PWA, favicon |

Chaque version existe en 4 couleurs :

| Suffixe | Symbole | Point | Texte | « + » | Fonds autorisés |
|---|---|---|---|---|---|
| `principal` | vert `#0F5B4C` | safran | vert | terre cuite | chaux, blanc, sable |
| `inverse` | chaux `#F6F1E7` | safran | chaux | safran | vert, vert-900, encre, photo sombre |
| `mono-noir` | encre `#18211E` | — | encre | encre | impression une couleur, tampon, fax |
| `mono-blanc` | blanc | — | blanc | blanc | gravure, photo, fond très chargé |

Fond safran (campagnes uniquement) : symbole et texte en encre, point en chaux, « + » en vert.

## 4. Icône d'application

| Fichier | Taille | Remarque |
|---|---|---|
| `autoplus-icone-ios-1024.png` | 1024 | Carré plein, sans arrondi ni transparence (exigence Apple) |
| `autoplus-android-foreground-432.png` | 432 | Avant-plan de l'icône adaptative ; fond = `#0F5B4C` |
| `autoplus-icone-arrondie-1024.png` | 1024 | Présentations, site, fiches store web |
| `autoplus-icone-sombre-1024.png` | 1024 | Variante sur fond encre, si besoin |
| `autoplus-pwa-192/512.png` | 192, 512 | Web app |
| `favicon-16/32/48.png` | 16–48 | Le favicon 16 px n'a pas de point (illisible à cette taille) |

Expo (`app.json`, à appliquer après accord) : `icon` → `autoplus-icone-ios-1024.png` ; `android.adaptiveIcon.foregroundImage` → `autoplus-android-foreground-432.png`, `backgroundColor` `#0F5B4C` ; `splash.backgroundColor` `#0F5B4C` avec le logo vertical inverse ; `name` → « AUTO+ ».

## 5. Zone de protection et tailles minimales

- Zone de protection : **x = largeur d'un pâté** (1/3 de la hauteur du symbole), libre de tout élément, tout autour du logo.
- Symbole seul : **16 px** minimum à l'écran, 6 mm à l'impression.
- Logo horizontal : **96 px** de large minimum à l'écran, 25 mm à l'impression.

## 6. Interdits

1. Changer les couleurs (pas de bleu ni d'orange « historiques »).
2. Étirer, déformer, incliner ou pivoter le symbole : pivoté de 45°, il devient un « × ».
3. Changer le nom (« AutoPlus Maroc », « Auto+ ») ou écrire **DERB**.
4. Ajouter une ombre, un dégradé, un contour, un effet 3D ou une lueur.
5. Poser le logo principal sur une photo chargée : utiliser `inverse` ou `mono-blanc` sur une zone calme.
6. Recomposer le logo à partir d'une police : utiliser uniquement les fichiers fournis.
7. Remplacer le point safran par un autre pictogramme (voiture, clé, étoile).

## 7. Vérifications à faire avant le lancement

- [ ] Test de reconnaissance : 5 personnes, symbole seul à 32 px, question ouverte « ça vous fait penser à quoi ? ».
- [ ] Recherche d'antériorité de marque à l'OMPIC (classes 9, 35, 37, 42) avant tout dépôt. [À COMPLÉTER]
