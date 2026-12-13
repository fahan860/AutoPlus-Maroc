# AUTO+ — Règles UI par écran

> Version 1.0 · 2026-12-13. Maquettes de référence : canvas claude.ai « AUTO+ — identité visuelle », page « Identité AUTO+ » (écrans 01 à 10).
> Composants : `design_system.md`. Textes : skill `autoplus-brand-voice` (darija latine puis français, un seul appel à l'action).

## 1. Règle de vérité : statut des fonctions

Un écran ne montre comme disponible que ce qui est **implémenté** (`docs/business/07_strategie_startup.md` §4). Le reste porte le badge **« Bientôt »** (terre cuite) ou n'apparaît pas.

| Élément d'interface | Statut au 2026-12-13 | Traitement visuel |
|---|---|---|
| Liste et carte des garages, fiche, avis | ✅ Implémenté | Normal |
| Demande de RDV (véhicule, type de panne, description) | ✅ Implémenté | Normal |
| Suivi des RDV (demande → confirmé → en cours → terminé / annulé) | ✅ Implémenté | Normal |
| Assistant IA FR/darija + historique | ✅ Implémenté (LLM de test) | Normal, avec avertissement permanent |
| Estimation du prix d'un véhicule | ✅ Implémenté | Normal |
| Espace garagiste : tableau de bord, véhicules, avis, création de garage | ✅ Implémenté | Normal |
| Écran d'onboarding (3 écrans) | Proposé | Nouveau, à développer |
| Choix d'une date de RDV | ⚪ Planifié | Ligne grisée + « Bientôt » |
| Prix indicatifs sur la fiche | ⚪ Planifié (aucun relevé de prix) | Ligne de ticket « bientôt » |
| Score de complétude de la fiche garage | Proposé | « Bientôt » |
| Statistiques garagiste | Proposé (événements partiellement en place) | Écran complet avec « Bientôt », jamais de chiffre non mesuré |
| Notifications push / WhatsApp | ⚪ Planifié | Ne pas afficher |
| Paiement en ligne, garantie, devis digital | ⚪ Planifié | Ne pas afficher |

Vocabulaire interdit tant que ce n'est pas vrai : « garages vérifiés », « prix garantis », « certifié AUTO+ », « avis vérifiés » (dire « avis modérés »).

## 2. Principe Ticket clair

1. **Fiche transparente** : sur la fiche garage, un bloc « FICHE TRANSPARENTE » liste Adresse, Horaires, Spécialités, Prix indicatifs et Source en lignes de ticket.
2. **Une donnée absente est affichée** : « non renseigné », jamais une ligne masquée ni une valeur inventée. Petite mention sous le bloc : « Une information manque ? Elle est affichée comme manquante, jamais inventée. »
3. **Le statut de chaque information est visible** : spécialité « confirmé » (par le garagiste) ou « à confirmer » (issue de l'annuaire) ; source et année.
4. **Les chiffres sont en Plex Mono** et alignés à droite : distance, note, horaires, prix, compteurs.

## 3. Application automobiliste

### 01 · Onboarding (proposé)
- 3 écrans maximum, bouton « Passer » en haut à droite.
- Écran 1 : illustration quartier + « Garage mzyan, qrib mnek. » + promesse en français + 3 bénéfices (garages notés, assistant en darija, RDV sans appeler).
- Bas d'écran : « Commencer » (primary), « J'ai déjà un compte » (ghost), lien « Garagiste ? Crée ton espace pro ».

### 02 · Accueil (onglet Garages)
- En-tête : symbole + AUTO+, quartier détecté à droite.
- Titre en darija (Titre 1) : « Salam ! Tomobil dyalek fiha mochkil ? ».
- Carte assistant en vert avec motif quartier, **seul bouton safran de l'écran** : « Parler à l'assistant ».
- Barre de recherche, puis « Garages près de toi » + lien « Voir la carte », 2 à 5 cartes garage.

### 03 · Recherche
- Recherche active (bordure verte), puces de types de panne (les 6 types de l'app), carte avec repères numérotés et position de l'utilisateur en bleu info, bascule Carte/Liste.
- Résultats : « N GARAGES · TRIÉS PAR DISTANCE » en Plex Mono, cartes numérotées comme les repères.

### 04 · Fiche garage
- Photo en tête (ou emplacement sable si aucune photo), bouton retour rond blanc.
- Nom (Titre 1), note + nombre d'avis + badge « Avis modérés ».
- Bloc Fiche transparente, puis avis récents.
- Barre d'action fixe : bouton « Appeler » carré (secondary) + « Demander un RDV » (primary).

### 05 · Demande de RDV
- Étapes numérotées : 1 · Ton véhicule (puces + « + Ajouter ») ; 2 · Type de panne ; 3 · Description (optionnelle, darija acceptée).
- Ligne « Choisir une date » grisée avec « Bientôt » tant que la fonction n'existe pas.
- Alerte info : « Le garage confirme ton RDV. Tu suis sa réponse dans Mes RDV. »
- Bouton fixe « Envoyer la demande ». Après envoi : alerte succès + redirection vers « Mes RDV ».

### 06 · Assistant IA
- En-tête : pastille verte avec icône étincelles safran, « Assistant AUTO+ », « Darija · Français », lien « Historique ».
- Bulles (utilisateur en vert, assistant en blanc), 2 questions de précision au maximum.
- Carte d'analyse : gravité → causes possibles → vérifications sans risque → garage conseillé → sources → avertissement.
- Champ « Kteb hna… » + bouton d'envoi safran.
- Danger (ex. freins qui lâchent) : alerte rouge pleine en haut de la réponse.

### Mes RDV, Véhicules, Profil
Mêmes composants : liste de cartes avec badge de statut, fil de statut dans le détail, état vide illustré.

## 4. Espace garagiste

Même marque et mêmes composants. **Vouvoiement en français**, salutation en darija. Le vert domine ; le safran reste réservé à l'action principale ou au signal « en cours ».

### 07 · Tableau de bord
- En-tête : symbole + AUTO+ + badge « Espace garagiste » + cloche.
- Titre : « Salam ! N nouvelles demandes ».
- 4 compteurs en Plex Mono : Demandes (info), Confirmés (vert), En cours (alerte), Terminés (succès).
- « Nouvelles demandes » : cartes avec type de panne, véhicule, description du client entre guillemets, ancienneté, boutons « Refuser » (danger) et « Accepter » (primary).

### 08 · Gestion des rendez-vous
- Puces de filtre par statut.
- Carte détaillée : badge, titre panne + véhicule, fil de statut, lignes de ticket (véhicule, type, date de la demande), description, actions selon le statut (Confirmer → Démarrer → Marquer terminé).

### 09 · Profil professionnel
- Bloc de complétude (« Bientôt »), photo, nom, adresse, spécialités en puces : celles choisies par le garagiste deviennent « confirmé » pour les clients.
- Horaires en texte libre avec exemple (« lun–sam 09:00–18:30 »).

### 10 · Statistiques (proposé)
- Période (7 j / 30 j / 3 mois), 4 indicateurs (vues de la fiche, demandes, acceptées, note), histogramme des demandes par jour, une phrase d'interprétation.
- N'afficher une valeur que si elle est mesurée par les événements de l'app ; sinon « — » et l'explication.

## 5. Contenu et ton dans l'interface

- Titres d'accueil en darija latine ; libellés fonctionnels en français court (« Demander un RDV »).
- Messages d'erreur : ce qui s'est passé + comment corriger, sans code technique.
- Nombres : virgule décimale (4,6), espace avant les unités (1,2 km), heures sur 24 h (09:00).
- Données d'exemple dans les maquettes : toujours signalées « Données d'exemple ». Jamais de vrai nom de mécanicien ni de numéro.

## 6. Présence digitale (à produire après l'intégration)

| Support | Règles |
|---|---|
| Landing page | Fond chaux, hero vert avec motif quartier, titre darija en Bricolage Display, capture de l'app, un seul CTA safran (« Télécharger »). Sections : problème → comment ça marche (3 étapes) → assistant en darija → garagistes. |
| Posts Instagram (1080 × 1350) | 3 gabarits : *Panne expliquée* (fond vert, question darija en grand), *Conseil entretien* (fond chaux, ligne de ticket), *Garagiste partenaire* (photo avec accord + bandeau vert). Logo symbole en bas, un seul appel à l'action. |
| Publicités | Accroche < 10 mots, safran pour le CTA, jamais de prix ni de délai garanti. |
| Visuels de lancement | Vertical inverse sur vert, « Garage mzyan, qrib mnek. », date et ville. |
| Pitch / rapport PFA | Fond blanc, titres Bricolage, chiffres clés en Plex Mono, étiquettes [FAIT] / [ESTIMATION] / [HYPOTHÈSE]. |
