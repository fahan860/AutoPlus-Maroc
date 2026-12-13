# AUTO+ — Design system

> Version 1.0 · 2026-12-13. Valeurs : `docs/brand/tokens/` (`tokens.json` au format W3C DTCG, `tokens.css` pour le web, `tokens.js` pour React Native). Les tokens sont générés depuis une source unique : on ne modifie jamais une valeur à la main dans un composant.

## 1. Principes

1. **Une action principale par écran**, en bas, à portée de pouce.
2. **Tout est lisible au soleil** : contrastes AA au minimum, texte de 15 px au moins.
3. **Transparence visible** (Ticket clair) : une donnée affiche sa source et son statut ; une donnée absente est écrite comme absente.
4. **Calme** : le rouge est réservé aux erreurs et aux vrais dangers.
5. **Même système pour l'automobiliste et le garagiste** : les composants sont identiques, seul le ton change (tutoiement / vouvoiement).

## 2. Tokens

### Couleurs sémantiques (à utiliser dans le code)

| Token | Clair | Usage |
|---|---|---|
| `primary` / `primaryPressed` / `onPrimary` | `#0F5B4C` / `#093A31` / `#FFFFFF` | Bouton principal, liens, onglet actif |
| `accent` / `accentPressed` / `onAccent` | `#F2A900` / `#D99700` / `#18211E` | CTA unique fort (assistant, onboarding) |
| `secondary` / `onSecondary` | `#C4553A` / `#FFFFFF` | Badges « Bientôt », marketing |
| `background` | `#F6F1E7` | Fond d'écran |
| `surface` / `surfaceMuted` | `#FFFFFF` / `#EFE9DD` | Cartes, champs / squelettes de chargement |
| `textPrimary` / `textSecondary` / `textDisabled` | `#18211E` / `#5C6662` / `#8C938F` | Textes |
| `border` / `borderStrong` | `#E7DCC8` / `#CFC2A8` | Bordures, pointillés des lignes de ticket |
| `focus` | `#F8CC5C` | Anneau de focus (3 px, décalé de 2 px) |
| `success`, `warning`, `error`, `info` (+ `…Bg`) | voir `visual_identity.md` | États |
| `selectedBg` | `#E8F2EE` | Élément sélectionné, pastille d'onglet actif |
| `disabledBg` | `#E9E3D6` | Bouton désactivé |

Mode sombre : valeurs proposées dans `colorsDark`, **non validées**, à ne pas activer pour le pilote.

### Espacements (base 4)

`s1` 4 · `s2` 8 · `s3` 12 · `s4` 16 · `s5` 20 · `s6` 24 · `s8` 32 · `s12` 48

- Marge latérale d'écran : 20. Espace entre cartes : 10–12. Espace entre sections : 24.

### Rayons

`xs` 6 (badges) · `sm` 10 (puces de filtre, petits boutons) · `md` 14 (boutons, champs, cartes) · `lg` 20 (cartes mises en avant) · `xl` 28 (feuilles, hero) · `full` (pilules, avatars)

### Élévation

- `card` : ombre douce, ou bordure `border`, **jamais les deux**.
- `sheet` : feuilles du bas, menus.
- Aucune autre ombre.

### Tailles

Zone tactile 48 · bouton 48 · champ 48 · puce 36 · icônes 16/20/24/32 · barre d'onglets 64 (+ zone de sécurité) · marge d'écran 20.

### Mouvement

`fast` 120 ms (appui) · `base` 200 ms (apparition) · `slow` 320 ms (feuille) · easing `cubic-bezier(0.2, 0, 0, 1)`. Respecter « Réduire les animations » du système.

## 3. Composants

Chaque composant est spécifié avec ses états. Les noms proposés pour React Native sont entre parenthèses (dossier `mobile/src/components/ui/`, à créer lors de l'intégration).

### Bouton (`Button`)

| Variante | Fond | Texte | Bordure | Quand |
|---|---|---|---|---|
| `primary` | primary | onPrimary | — | Action principale de l'écran |
| `accent` | accent | onAccent | — | Une seule par écran, action phare (assistant, onboarding) |
| `secondary` | surface | primary | 1,5 px primary | Action alternative |
| `ghost` | transparent | primary | — | Action tertiaire, lien |
| `danger` | surface | error | 1,5 px error | Annuler un RDV, supprimer |

États : repos · appuyé (fond `…Pressed`, ou `selectedBg` pour secondary/ghost) · désactivé (`disabledBg`, texte `textDisabled`) · chargement (indicateur + libellé « Envoi… », bouton non cliquable) · focus (anneau `focus`).
Taille : hauteur 48, padding horizontal 18, rayon `md`, texte `button`. Libellé = verbe d'action (« Demander un RDV », pas « OK »).

### Champ de saisie (`TextField`)

- Libellé au-dessus (`label`), jamais de placeholder qui sert de libellé.
- Hauteur 48, rayon 12, fond `surface`, bordure 1 px `border`.
- Focus : bordure 2 px `primary` + halo `vert-100`. Erreur : bordure 2 px `error` + message sous le champ avec icône, qui dit comment corriger. Désactivé : fond `#F1ECE2`, texte `textSecondary`.
- Zone de texte : hauteur minimale 84.

### Recherche (`SearchBar`)

Pilule, hauteur 48, icône loupe à gauche, bouton effacer à droite quand rempli, bordure 2 px `primary` quand active. Raccourci carte possible à droite.

### Puce de filtre (`Chip`)

Hauteur 36, rayon `full`. Inactive : fond `surface`, bordure `border`. Active : fond `primary`, texte blanc. Défilement horizontal si nécessaire.

### Badge (`Badge`)

Rayon `xs`, texte 11 px gras, fond pâle + texte foncé de la même famille.

| Badge | Ton |
|---|---|
| Demande | info |
| Confirmé · Avis modérés · confirmé | vert |
| En cours · En vérification · À vérifier rapidement | alerte (safran) |
| Terminé | succès |
| Annulé · À confirmer · non renseigné | neutre |
| Bientôt · Proposition future | terre cuite |

### Ligne de ticket (`TicketRow`) — principe Ticket clair

`Libellé` à gauche (Inter 13, `textSecondary`) · espace · `valeur` à droite (Plex Mono 13, `textPrimary`). Séparateur pointillé `borderStrong` entre les lignes, pas après la dernière.
Valeurs normalisées : « non renseigné » (`textSecondary`), « à confirmer » (neutre), « bientôt » (terre cuite), source « Telecontact · 2026 ».

### Carte garage (`GarageCard`)

Fond `surface`, rayon `md`, padding 12–14. Contenu : vignette 44 (photo ou icône garage sur `vert-50`) · nom (Titre 3) · quartier + spécialité (légende) · à droite distance et note en Plex Mono · ligne de badges (spécialité confirmée / à confirmer, avis modérés).
États : repos, appuyé (fond `selectedBg`), squelette de chargement.

### Notation (`Rating`)

Affichage : étoile safran + note en Plex Mono 600 + « (n avis) ». Saisie : 5 étoiles de 44 px, vides en `sable`. Jamais de note décimale inventée : « Pas encore noté » si aucun avis.

### Alerte (`Alert`)

Fond pâle de l'état + icône + titre gras + texte. L'alerte de **sécurité de l'assistant** (« Wqef f blasa mamna ») est la seule en aplat rouge plein, texte blanc.

### Fil de statut (`StatusTimeline`)

Demande → Confirmé → En cours → Terminé. Étape passée : pastille pleine `primary` avec ✓ ; étape actuelle : pastille safran ; à venir : contour `borderStrong`. Libellé sous chaque pastille.

### Navigation par onglets (`TabBar`)

Fond `surface`, bordure haute `border`, icône 22 + libellé 11 px. Actif : couleur `primary`, pastille `selectedBg` derrière l'icône, libellé gras.
Automobiliste : Garages · Assistant · Véhicules · Mes RDV · Profil. Garagiste : Tableau de bord · Véhicules · Avis · Profil.

### En-tête d'écran (`ScreenHeader`)

Bouton retour 44 × 44 (icône chevron, `accessibilityLabel` « Retour ») + titre Titre 2. Écrans racine : titre Titre 1 en Bricolage, sans barre colorée.

### Feuille / modale (`Sheet`)

Fond `surface`, rayon `xl` en haut, poignée 36 × 4, voile `scrim`. Confirmation destructive : bouton `secondary` « Garder » + bouton `danger`.

### États d'écran

| État | Contenu |
|---|---|
| Chargement | Squelettes `surfaceMuted` à la forme du contenu (pas de spinner plein écran) |
| Vide | Symbole AUTO+ pâle (vert-100), phrase en darija + français, une action (« Chercher un garage ») |
| Erreur réseau | Icône wifi barré rouge, « Pas de connexion », bouton « Réessayer » |
| Erreur serveur | « Un problème de notre côté », « Réessayer », sans code technique |
| Succès | Alerte succès en haut, ou feuille de confirmation |

### Message de l'assistant (`ChatBubble`, `DiagnosisCard`)

Bulle utilisateur : fond `primary`, texte blanc, coin bas droit 4. Bulle assistant : fond `surface`, coin bas gauche 4.
Carte d'analyse : badge de gravité → « Chno ymken ykoun / Causes possibles » → « Chno tqder tchouf / À vérifier sans risque » → garages conseillés → sources en Plex Mono 10 → avertissement « Il ne remplace pas le mécanicien ».

## 4. Responsive

| Plage | Grille | Marges | Navigation |
|---|---|---|---|
| Mobile 360–430 | 4 colonnes | 20 | Onglets en bas (5 max) |
| Tablette ≥ 768 | 8 colonnes | 32 | Onglets en bas ; liste et carte côte à côte |
| Web ≥ 1024 | 12 colonnes, contenu 1200 max | 32–48 | Barre en haut ; espace garagiste avec menu latéral |

Les tailles de texte ne diminuent pas sur petit écran : le contenu passe à la ligne ou défile.

## 5. Accessibilité (obligatoire)

- Contraste AA : 4,5:1 pour le texte, 3:1 pour les icônes et le texte ≥ 18 px gras.
- Zone tactile ≥ 48 × 48.
- `accessibilityLabel` sur chaque icône cliquable ; `accessibilityRole` correct (button, link, header).
- Ordre de lecture = ordre visuel.
- Pas d'information portée par la couleur seule.

## 6. Intégration dans le code (après accord, en PR séparée)

1. Copier `tokens/tokens.js` dans `mobile/src/theme/tokens.js` ; faire de `colors.js` un alias temporaire vers les nouveaux tokens.
2. Installer `@expo-google-fonts/bricolage-grotesque`, `@expo-google-fonts/inter`, `@expo-google-fonts/ibm-plex-mono` et `lucide-react-native`.
3. Créer `mobile/src/components/ui/` (Button, TextField, Chip, Badge, TicketRow, GarageCard, Rating, Alert, StatusTimeline, EmptyState).
4. Remplacer les ~20 couleurs codées en dur et les emojis d'onglets, écran par écran (une PR par groupe d'écrans).
5. Mettre à jour `app.json` : nom « AUTO+ », icône, icône adaptative, splash (voir `logo_guidelines.md` §4).
6. Revue `code-reviewer` (0 point bloquant) et diff relu sur GitHub avant fusion.
