// Couleurs de l'app, alignées sur l'identité visuelle AUTO+ v1.0 (docs/brand/).
// Les valeurs viennent de tokens.js (copie de docs/brand/tokens/tokens.js) : ne pas coder de couleur ici.
// Les clés historiques (primary, accent, text…) sont gardées pour ne casser aucun écran.
import { colors as tokens } from './tokens';

export const colors = {
  primary: tokens.primary, // #0F5B4C vert atelier
  primaryDark: tokens.primaryPressed, // #093A31
  // accent = safran foncé #8A5F00 (texte / fond sous texte blanc) ; le safran de la charte
  // (tokens.accent #F2A900) = accentSafran, réservé au bouton phare, jamais en texte sur fond clair.
  accent: tokens.warning,
  accentSafran: tokens.accent,
  background: tokens.background, // #F6F1E7 chaux
  surface: tokens.surface, // #FFFFFF
  text: tokens.textPrimary, // #18211E encre
  textMuted: tokens.textSecondary, // #5C6662 pierre
  border: tokens.border, // #E7DCC8 sable
  danger: tokens.error, // #B3261E
  success: tokens.success, // #1E7A4F
};
