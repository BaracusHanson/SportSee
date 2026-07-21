import { useEffect, useState } from 'react'
import {
  getUserMainData,
  getUserActivity,
  getUserAverageSessions,
  getUserPerformance,
} from '../services/userService'

/**
 * Charge et normalise l'ensemble des données d'un utilisateur (infos, activité,
 * durée moyenne des sessions, performance). Les composants n'ont jamais à
 * connaître services/ ou adapters/ : ils consomment { data, loading, error }.
 *
 * @param {number|string} id - id de l'utilisateur (ex: 12, 18)
 * @returns {{
 *   data: { mainData: object, activity: object, averageSessions: object, performance: object } | null,
 *   loading: boolean,
 *   error: Error | null,
 * }}
 */
export function useUserData(id) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    setLoading(true)
    setError(null)

    Promise.all([
      getUserMainData(id),
      getUserActivity(id),
      getUserAverageSessions(id),
      getUserPerformance(id),
    ])
      .then(([mainData, activity, averageSessions, performance]) => {
        if (ignore) return
        setData({ mainData, activity, averageSessions, performance })
      })
      .catch((err) => {
        if (ignore) return
        setError(err)
      })
      .finally(() => {
        if (ignore) return
        setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [id])

  return { data, loading, error }
}
