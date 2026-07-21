/**
 * Normalise les données brutes de l'API SportSee vers un modèle interne stable,
 * seul format consommé par les composants. Nécessaire car le champ de score de
 * USER_MAIN_DATA s'appelle "todayScore" pour certains users et "score" pour
 * d'autres selon l'API.
 */

const KIND_LABEL_FR = {
  cardio: 'Cardio',
  energy: 'Énergie',
  endurance: 'Endurance',
  strength: 'Force',
  speed: 'Vitesse',
  intensity: 'Intensité',
}

// Ordre d'affichage attendu sur le radar (maquette Figma).
const KIND_ORDER = ['intensity', 'speed', 'strength', 'endurance', 'energy', 'cardio']

export class UserAdapter {
  /**
   * @param {object} raw - réponse brute de GET /user/:id (raw.data)
   * @returns {{ id: number, firstName: string, lastName: string, age: number, score: number, keyData: object }}
   */
  normalizeMainData(raw) {
    return {
      id: raw.id,
      firstName: raw.userInfos.firstName,
      lastName: raw.userInfos.lastName,
      age: raw.userInfos.age,
      score: raw.todayScore ?? raw.score,
      keyData: {
        calorieCount: raw.keyData.calorieCount,
        proteinCount: raw.keyData.proteinCount,
        carbohydrateCount: raw.keyData.carbohydrateCount,
        lipidCount: raw.keyData.lipidCount,
      },
    }
  }

  /**
   * @param {object} raw - réponse brute de GET /user/:id/activity (raw.data)
   * @returns {{ userId: number, sessions: Array<{ day: number, kilogram: number, calories: number }> }}
   */
  normalizeActivity(raw) {
    return {
      userId: raw.userId,
      sessions: raw.sessions.map((session, index) => ({
        day: index + 1,
        kilogram: session.kilogram,
        calories: session.calories,
      })),
    }
  }

  /**
   * @param {object} raw - réponse brute de GET /user/:id/average-sessions (raw.data)
   * @returns {{ userId: number, sessions: Array<{ day: number, sessionLength: number }> }}
   */
  normalizeAverageSessions(raw) {
    return {
      userId: raw.userId,
      sessions: raw.sessions.map((session) => ({
        day: session.day,
        sessionLength: session.sessionLength,
      })),
    }
  }

  /**
   * @param {object} raw - réponse brute de GET /user/:id/performance (raw.data)
   * @returns {{ userId: number, data: Array<{ subject: string, value: number }> }}
   */
  normalizePerformance(raw) {
    const dataByKind = raw.data.reduce((acc, { kind, value }) => {
      acc[raw.kind[kind]] = value
      return acc
    }, {})

    return {
      userId: raw.userId,
      data: KIND_ORDER.map((kind) => ({
        subject: KIND_LABEL_FR[kind],
        value: dataByKind[kind],
      })),
    }
  }
}
