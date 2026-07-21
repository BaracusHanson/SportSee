/**
 * Seuil de bascule vers la mise en page compacte (écran minimum imposé : 1024×780).
 * Doit rester identique au bloc `@media` utilisé dans les fichiers CSS
 * (Profile.css, Header.css, Sidebar.css, index.css, NutritionCards.css) :
 * le CSS gère les tailles/espacements, ce hook gère les props JS des graphiques
 * (hauteur, marges, rayon) qui ne peuvent pas être pilotées par CSS seul.
 */
export const COMPACT_VIEWPORT_QUERY = '(max-width: 1024px) and (max-height: 780px)'
