---
name: autoplus-visual-identity
description: Identité visuelle officielle AUTO+ (direction Derb + Ticket clair) — à utiliser pour toute décision visuelle (écrans, composants, couleurs, logo, icônes, posts, landing page, pitch). Complète autoplus-brand-voice, qui gouverne les textes.
---

# Identité visuelle AUTO+

> **Source de vérité** : ce fichier (`.claude/skills/autoplus-visual-identity/SKILL.md`) + `docs/brand/` du dépôt. Version 1.0, validée par la responsable le 2026-12-13. Toute modification passe par une PR.
> **Complémentaire de `autoplus-brand-voice`** : ce skill dit comment AUTO+ se *voit* ; `autoplus-brand-voice` dit comment AUTO+ *parle*. Pour tout support destiné aux automobilistes ou garagistes, appliquer les deux.

## Quand l'utiliser

Avant de concevoir ou modifier un écran mobile, un composant, une maquette, un post, une publicité, une landing page, une affiche, un deck de pitch ou un document de marque AUTO+ ; avant de choisir une couleur, une police, une icône ou une image ; avant de relire une PR qui touche à l'interface.

## 1. Règles non négociables

1. **Le nom est AUTO+.** En capitales, avec le « + ». Jamais « AutoPlus », « AutoPlus Maroc », « Auto+ ». **DERB est le nom interne de la direction artistique : il n'apparaît jamais** dans une interface, un logo ou un support.
2. **Logo** : utiliser uniquement les fichiers de `docs/brand/assets/logo/`. Ne jamais le recomposer avec une police, le déformer, le pivoter, le recolorer ou lui ajouter un effet.
3. **Ne montrer comme disponible que ce qui est implémenté** (`docs/business/07_strategie_startup.md` §4). Le reste : badge « Bientôt » ou absent. Dire « avis modérés », jamais « avis vérifiés » ou « garages vérifiés » ; jamais de prix ou de délai garanti.
4. **Aucune donnée inventée** dans une maquette sans la mention « Données d'exemple » ; aucun vrai nom de mécanicien, numéro de téléphone ou visage sans accord dans le dépôt public.
5. **Accessibilité AA** : contraste texte ≥ 4,5:1, zone tactile ≥ 48 × 48, pas d'information par la couleur seule, pas d'emoji dans l'interface.

## 2. Concept

- **Derb (proximité)** : AUTO+ est le voisin qui connaît les bons garages du quartier. Chaleur marocaine moderne, **sans folklore** (pas de zellige, arcades, babouches, théières).
- **Ticket clair (transparence)**, deux principes :
  1. *Fiche transparente* : chaque information du garage en ligne « libellé ........ valeur », avec sa source et son statut (confirmé, à confirmer, non renseigné, bientôt). Une donnée absente est affichée comme absente.
  2. *Données lisibles* : prix, horaires, distances, notes et compteurs en IBM Plex Mono, alignés à droite.
- Personnalité : proche, clair, fiable, moderne, marocain, calme. Jamais luxueux, froid, industriel, enfantin ou alarmiste.

## 3. Logo (piste « Quartier »)

- Symbole : quatre pâtés de maisons arrondis vus du ciel ; les rues dessinent un « + » **en creux** ; la place centrale porte un **point safran** (« ton garage est ici »).
- Logotype : Bricolage Grotesque ExtraBold, approche −2 %. Le « + » est **terre cuite sur fond clair**, **safran sur fond foncé**.
- Versions : `horizontal` (par défaut), `vertical`, `symbole`, `logotype` × `principal` (fonds clairs) / `inverse` (vert, encre, photo sombre) / `mono-noir` / `mono-blanc` (sans point).
- Zone de protection = largeur d'un pâté. Minimum : symbole 16 px, horizontal 96 px.
- Icône d'app : tuile vert `#0F5B4C`, pâtés chaux, point safran (`app-icon/`). Android adaptive : fond `#0F5B4C`.

## 4. Couleurs

| Rôle | Token | HEX |
|---|---|---|
| Primaire (actions, liens, onglet actif) | `primary` | `#0F5B4C` vert atelier |
| Primaire appuyé | `primaryPressed` | `#093A31` |
| Accent (1 seul CTA fort par écran, point du logo) | `accent` | `#F2A900` safran, texte `#18211E` dessus |
| Secondaire (marketing, « + » du logo, « Bientôt ») | `secondary` | `#C4553A` terre cuite |
| Fond | `background` | `#F6F1E7` chaux |
| Surfaces | `surface` | `#FFFFFF` |
| Texte | `textPrimary` / `textSecondary` | `#18211E` encre / `#5C6662` pierre |
| Bordures | `border` / `borderStrong` | `#E7DCC8` sable / `#CFC2A8` |
| Succès | `success` / `successBg` | `#1E7A4F` / `#E1F2E8` |
| Alerte | `warning` / `warningBg` | `#8A5F00` / `#FDEFC8` |
| Erreur | `error` / `errorBg` | `#B3261E` / `#FBE4E2` |
| Info | `info` / `infoBg` | `#1F5FAD` / `#E3EDF9` |
| Sélection | `selectedBg` | `#E8F2EE` |

Nuances : vert 50 `#E8F2EE` · 100 `#CFE4DB` · 300 `#7FB3A0` · 500 `#1F7A65` · 700 `#0F5B4C` · 900 `#093A31` ; safran 100 `#FDEFC8` · 300 `#F8CC5C` · 500 `#F2A900` · 700 `#8A5F00` ; terre 100 `#F5E2DC` · 500 `#C4553A` · 700 `#9A3F2A`.

Règles :
- Proportions : ~60 % chaux/blanc, 25 % vert, 10 % encre, 5 % safran + terre cuite.
- **Safran jamais en texte sur fond clair** (utiliser `#8A5F00`). **Blanc sur terre cuite seulement ≥ 18 px gras** (4,5:1).
- **Terre cuite ≠ erreur.** Le rouge erreur a toujours une icône.
- Un seul bouton safran par écran. Pas de dégradé, de lueur ni d'ombre colorée.
- Interdit : revenir au bleu marine + orange de l'ancien thème (`#1B4F72`, `#E67E22`, `#1A1A2E`, `#F57C00`).
- Mode sombre : proposé dans les tokens, **non validé** : ne pas l'activer sans accord.

## 5. Typographie

| Usage | Police | Taille / interligne |
|---|---|---|
| Display | Bricolage Grotesque 800, −0,8 px | 40 / 44 |
| Titre 1 (titre d'écran) | Bricolage Grotesque 800, −0,4 px | 28 / 32 |
| Titre 2 (section) | Bricolage Grotesque 700 | 20 / 26 |
| Titre 3 (nom dans une carte) | Inter 700 | 17 / 22 |
| Texte | Inter 400 | 15 / 22 (17 / 26 pour l'assistant) |
| Libellé / bouton | Inter 600 | 13 / 18 · 15 / 20 |
| Légende | Inter 400 | 12 / 16 |
| Données | IBM Plex Mono 500 | 14 / 20 · 12 / 16 |

- Expo : `@expo-google-fonts/bricolage-grotesque`, `@expo-google-fonts/inter`, `@expo-google-fonts/ibm-plex-mono`.
- Darija en lettres latines d'abord, puis français. Pas d'écriture arabe dans l'interface (sauf saisie d'une plaque).
- Casse de phrase ; capitales réservées aux petits libellés Plex Mono (« FICHE TRANSPARENTE »).
- Texte ≥ 15 px dans l'app ; grossissement système jusqu'à 130 % sans troncature.

## 6. Espacements, rayons, élévation

- Espacements (base 4) : 4, 8, 12, 16, 20, 24, 32, 48. Marge d'écran 20.
- Rayons : xs 6 (badge), sm 10 (puce), md 14 (bouton, champ, carte), lg 20, xl 28 (feuille), full (pilule).
- Élévation : `card` (douce) ou bordure sable, jamais les deux ; `sheet` pour les feuilles. Rien d'autre.
- Hauteurs : bouton, champ et zone tactile 48 ; puce 36 ; onglets 64.

## 7. Icônes, illustration, photo

- Icônes : base Lucide (ISC), grille 24, trait 2 px, bouts arrondis, une couleur. Tailles 16/20/24/32. `accessibilityLabel` sur toute icône cliquable. **Pas d'emoji, pas de clé à molette, de piston ni de voiture de sport.**
- Illustration : plans de quartier vus du ciel en blocs arrondis (vert-100, sable) ; le safran marque « ton » garage ; personnages simples à deux tons.
- Photo : vrais garagistes et automobilistes de Casablanca, lumière du jour, accord écrit. Pas de banque d'images, de luxe ni d'atelier sombre.
- Motif « quartier » : symbole sans point répété à 10–20 % d'opacité, jamais derrière du texte courant.

## 8. Composants (voir `docs/brand/design_system.md`)

- **Button** : primary · accent (1/écran) · secondary (contour) · ghost · danger ; états repos, appuyé, désactivé, chargement, focus (anneau `#F8CC5C`). Libellé = verbe d'action.
- **TextField** : libellé au-dessus, 48 px ; focus bordure verte 2 px ; erreur bordure rouge + message qui explique comment corriger.
- **SearchBar** (pilule), **Chip** (active = vert plein), **Badge** de statut :
  Demande = info · Confirmé / Avis modérés = vert · En cours / En vérification = alerte · Terminé = succès · Annulé / À confirmer / non renseigné = neutre · Bientôt = terre cuite.
- **TicketRow** : libellé Inter 13 pierre à gauche, valeur Plex Mono 13 à droite, séparateur pointillé `#CFC2A8`.
- **GarageCard** : vignette 44, nom, quartier + spécialité, distance et note en mono, badges confirmé / à confirmer.
- **Rating** : étoile safran + note mono + (n avis) ; « Pas encore noté » sinon.
- **StatusTimeline** : Demande → Confirmé → En cours → Terminé.
- **Alert** : fond pâle + icône ; seule l'alerte de sécurité de l'assistant est en aplat rouge plein.
- **TabBar** : automobiliste = Garages · Assistant · Véhicules · Mes RDV · Profil ; garagiste = Tableau de bord · Véhicules · Avis · Profil. Actif : vert + pastille `#E8F2EE`.
- **États d'écran** : chargement en squelettes (pas de spinner plein écran), vide illustré avec une action, erreur réseau avec « Réessayer ».
- **Assistant** : bulles vert (utilisateur) / blanc (assistant) ; carte d'analyse = gravité → causes → vérifications sans risque → garages → sources → « il ne remplace pas le mécanicien ».

## 9. Écrans de référence

Maquettes 01 à 10 : canvas hors dépôt (« AUTO+ — identité visuelle ») ; captures dans `docs/brand/AUTOplus_Brand_Book.pdf`.
Règles d'écran : voir `docs/brand/ui_guidelines.md` (onboarding (proposé), accueil, recherche, fiche garage, demande de RDV, assistant ; tableau de bord garagiste, gestion des RDV, profil pro, statistiques (proposé)).
- Accueil : titre darija « Salam ! Tomobil dyalek fiha mochkil ? », carte assistant verte avec le seul bouton safran.
- Fiche garage : bloc FICHE TRANSPARENTE (Adresse, Horaires, Spécialités, Prix indicatifs « bientôt », Source), barre fixe Appeler + Demander un RDV.
- Espace garagiste : même système, vouvoiement en français, compteurs en Plex Mono.

## 10. Cohérence entre supports

| Support | Fond | Titres | Accent |
|---|---|---|---|
| App automobiliste | chaux | Bricolage, vert/encre | safran (1 CTA) |
| Espace garagiste | chaux | Bricolage, encre | vert ; safran pour l'action principale |
| Web / landing | chaux + bandes vertes | Bricolage Display | safran |
| Réseaux sociaux (1080 × 1350) | vert, safran ou chaux | darija en grand | 1 appel à l'action |
| Pitch / rapport | blanc ou chaux | Bricolage | vert, safran pour les chiffres clés |

## 11. Code

- Tokens : `docs/brand/tokens/tokens.js` → `mobile/src/theme/tokens.js` ; web : `tokens.css` (variables `--ap-*`). Ne jamais coder une couleur en dur dans un composant.
- Régénérer (PowerShell) : `cd docs/brand/tools; python build_tokens.py; python build_logo.py`. La police n'est pas versionnée : l'installer d'abord (en-tête de `build_logo.py`).
- Une intégration visuelle = une branche = une PR, revue `code-reviewer`, diff relu avant fusion.

## 12. Contrôle avant de livrer un visuel

- [ ] Nom « AUTO+ » exact, logo issu des fichiers officiels, DERB absent.
- [ ] Couleurs issues des tokens ; un seul bouton safran ; pas d'ancien bleu/orange.
- [ ] Bricolage pour les titres, Inter pour l'interface, Plex Mono pour les données.
- [ ] Contraste ≥ 4,5:1, zones tactiles ≥ 48, statuts avec libellé.
- [ ] Seules des fonctions implémentées sont montrées comme disponibles ; le reste « Bientôt ».
- [ ] Données d'exemple signalées ; aucun nom, numéro ou visage sans accord.
- [ ] Textes conformes à `autoplus-brand-voice` (darija latine puis français, un seul appel à l'action).
