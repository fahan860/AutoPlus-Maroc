# AUTO+ — Identité visuelle

> Version 1.0 · 2026-12-13 · Direction **Derb** (proximité) + principes **Ticket clair** (transparence).
> Valeurs exactes : `docs/brand/tokens/tokens.json` (source de vérité pour le code). Logo : `logo_guidelines.md`. Composants : `design_system.md`.

## 1. Couleurs

### Couleurs de marque

| Nom | HEX | RGB | Rôle | Texte posé dessus (contraste) |
|---|---|---|---|---|
| **Vert atelier** | `#0F5B4C` | 15, 91, 76 | Primaire : actions, en-têtes, liens, onglet actif | Blanc 8,0:1 ✅ |
| **Safran** | `#F2A900` | 242, 169, 0 | Accent : CTA fort (1 par écran), point du logo, « ton » garage | Encre 8,2:1 ✅ |
| **Terre cuite** | `#C4553A` | 196, 85, 58 | Secondaire : « + » du logo sur clair, marketing, badge « Bientôt » | Blanc 4,5:1 : uniquement texte ≥ 18 px gras |
| **Chaux** | `#F6F1E7` | 246, 241, 231 | Fond de l'app, du web et des documents | Encre 14,6:1 ✅ |

### Nuances

| Famille | 50 | 100 | 300 | 500 | 700 | 900 |
|---|---|---|---|---|---|---|
| Vert | `#E8F2EE` | `#CFE4DB` | `#7FB3A0` | `#1F7A65` | `#0F5B4C` ★ | `#093A31` |
| Safran | — | `#FDEFC8` | `#F8CC5C` | `#F2A900` ★ | `#8A5F00` | — |
| Terre cuite | — | `#F5E2DC` | — | `#C4553A` ★ | `#9A3F2A` | — |

### Neutres

| Nom | HEX | Rôle |
|---|---|---|
| Blanc | `#FFFFFF` | Surfaces : cartes, champs, feuilles |
| Chaux | `#F6F1E7` | Fond |
| Sable | `#E7DCC8` | Bordures, séparateurs, emplacements photo |
| Sable fort | `#CFC2A8` | Bordures marquées, pointillés « ticket » |
| Pierre | `#5C6662` | Texte secondaire (5,3:1 sur chaux, 6,0:1 sur blanc) |
| Encre | `#18211E` | Texte principal, mode sombre |

### Couleurs d'état (texte / fond)

| État | Texte | Fond | Contraste | Usage |
|---|---|---|---|---|
| Succès | `#1E7A4F` | `#E1F2E8` | 4,6:1 | RDV terminé, demande envoyée |
| Alerte | `#8A5F00` | `#FDEFC8` | 4,9:1 | « À vérifier rapidement », en cours |
| Erreur | `#B3261E` | `#FBE4E2` | 5,4:1 | Erreur de saisie, échec, danger |
| Info | `#1F5FAD` | `#E3EDF9` | 5,4:1 | Nouvelle demande, conseils |

### Règles

1. **Proportions dans un écran** : environ 60 % chaux/blanc, 25 % vert, 10 % encre, 5 % safran et terre cuite.
2. **Le safran n'est jamais du texte sur fond clair.** Il sert en aplat (bouton, point, surlignage) ; pour du texte, utiliser safran-700 `#8A5F00`.
3. **La terre cuite ne signale jamais une erreur.** L'erreur a son propre rouge `#B3261E` et toujours une icône.
4. **Un statut n'est jamais indiqué par la couleur seule** : toujours un libellé, plus une icône si possible.
5. **Un seul bouton safran par écran** : c'est l'action que l'on veut voir faire.
6. **Pas de dégradés, pas de lueurs, pas d'ombres colorées.**

## 2. Typographie

Trois familles Google Fonts, gratuites (licence SIL OFL) et disponibles pour Expo via `@expo-google-fonts/*`.

| Famille | Usage | Graisses |
|---|---|---|
| **Bricolage Grotesque** | Titres, logotype, chiffres clés marketing | 700, 800 |
| **Inter** | Interface et textes longs | 400, 500, 600, 700 |
| **IBM Plex Mono** | Prix, horaires, distances, notes, codes, identifiants | 500, 600 |

### Échelle (mobile)

| Style | Police | Taille / interligne | Exemple |
|---|---|---|---|
| Display | Bricolage 800, −0,8 px | 40 / 44 | Titre d'onboarding, accroche marketing |
| Titre 1 | Bricolage 800, −0,4 px | 28 / 32 | Titre d'écran |
| Titre 2 | Bricolage 700 | 20 / 26 | Titre de section |
| Titre 3 | Inter 700 | 17 / 22 | Nom de garage dans une carte |
| Texte large | Inter 400 | 17 / 26 | Paragraphes de l'assistant |
| Texte | Inter 400 | 15 / 22 | Texte courant |
| Libellé | Inter 600 | 13 / 18 | Libellés de champs, étiquettes |
| Légende | Inter 400 | 12 / 16 | Sources, mentions |
| Bouton | Inter 600 | 15 / 20 | Tous les boutons |
| Donnée | Plex Mono 500 | 14 / 20 | 1,2 km · 09:00–18:30 · ★ 4,6 |
| Donnée petite | Plex Mono 500 | 12 / 16 | Compteurs secondaires |

### Règles

- Texte de lecture : 15 px minimum dans l'app, 16 px pour les paragraphes sur le web.
- **Darija en lettres latines d'abord, français ensuite** (règle de `autoplus-brand-voice`). Les chiffres utilisés en darija (3, 7, 9) sont nets dans les trois familles.
- Pas d'écriture arabe dans l'interface, sauf demande explicite. Exception : la lettre d'une plaque d'immatriculation saisie par l'utilisateur.
- Titres en casse de phrase, jamais tout en capitales, sauf les libellés techniques en Plex Mono (« FICHE TRANSPARENTE »).
- Grossissement du texte système supporté jusqu'à 130 % sans troncature.

## 3. Iconographie

- **Base** : jeu open source Lucide (licence ISC), retouché si nécessaire.
- Grille de 24 px, **trait de 2 px**, extrémités et angles arrondis, une seule couleur (`currentColor`).
- Tailles : 16 (dans le texte), 20 (champs, listes), 24 (navigation), 32 (états vides).
- Icône seule cliquable : zone de 48 × 48 px et `accessibilityLabel` obligatoire.
- **Jamais d'emoji** dans l'interface (aujourd'hui, les onglets en utilisent : à remplacer).
- Pas de clé à molette, piston, roue ni silhouette de voiture de sport. La voiture du jeu d'icônes est une citadine simple.

| Sujet | Icône Lucide de base |
|---|---|
| Garage | `warehouse` / maison avec porte |
| Proximité | `map-pin` |
| Véhicule | `car` |
| Rendez-vous | `calendar` |
| Horaires | `clock` |
| Assistant | `message-square` + `sparkles` pour l'IA |
| Avis modérés | `shield-check` |
| Note | `star` (pleine en safran) |
| Notification | `bell` |
| Appeler | `phone` |
| Carte / Liste | `map` / `list` |
| Devis (futur) | `receipt` |
| Statistiques | `bar-chart-3` |

## 4. Illustration

- **Grammaire du logo** : plans de quartier vus du ciel, à plat, en blocs arrondis (vert-100, sable, chaux).
- **Le safran marque toujours « ton » garage ou l'élément à retenir.**
- Personnages simples à deux tons, sans traits du visage détaillés, habillés comme au quotidien à Casablanca.
- Usages : onboarding, états vides, pages d'erreur, posts pédagogiques.
- Interdits : zellige, arcades, babouches, théières (folklore) ; robots futuristes ; 3D brillante.

## 5. Photographie

| Oui | Non |
|---|---|
| Vrais garagistes dans leur atelier, regard caméra, avec accord écrit | Banques d'images |
| Lumière du jour, couleurs naturelles chaudes | Voitures de luxe, ambiance course |
| Mains, pièces et outils en gros plan, sans mise en scène | Mécanicien sale ou inquiétant, ambiance sombre |
| Automobilistes ordinaires devant un garage de quartier | Filtres saturés, noir et blanc dramatique |
| Rues de Casablanca : façades, rideaux métalliques, enseignes peintes | Visage, nom ou plaque lisible sans accord |

Règles légales et projet : aucun nom de mécanicien ni numéro de téléphone dans un fichier du dépôt public ; les photos de personnes restent hors du dépôt tant que l'accord écrit n'est pas archivé.

## 6. Motif

Le motif « quartier » (répétition du symbole sans point, opacité 10 à 20 %) sert de fond pour les en-têtes de campagne, le splash screen et les cartes de l'assistant. Jamais derrière du texte courant.

## 7. Ce qui s'applique partout

| Support | Fond | Titres | Accent |
|---|---|---|---|
| App mobile | Chaux | Bricolage, vert ou encre | Safran (1 CTA) |
| Espace garagiste | Chaux | Bricolage, encre | Vert (le safran reste pour l'action principale) |
| Web / landing page | Chaux et vert en alternance | Bricolage | Safran |
| Réseaux sociaux | Vert, safran ou chaux | Bricolage, darija en grand | Un seul appel à l'action |
| Documents (rapport, pitch) | Blanc ou chaux | Bricolage | Vert, safran pour les chiffres clés |
