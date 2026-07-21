import { useEffect, useState } from 'react'

/**
 * Suit l'état d'une media query en JS. Nécessaire en plus du CSS pur car certaines
 * props passées aux graphiques Recharts (hauteur, marges, rayon) ne peuvent pas
 * être pilotées par CSS — elles doivent être choisies côté JS selon la taille d'écran.
 *
 * @param {string} query - ex: "(max-width: 1024px)"
 * @returns {boolean} true si la query matche actuellement
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query)
    const listener = (event) => setMatches(event.matches)

    mediaQueryList.addEventListener('change', listener)
    return () => mediaQueryList.removeEventListener('change', listener)
  }, [query])

  return matches
}
