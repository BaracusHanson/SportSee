/**
 * Données mockées imitant la forme brute renvoyée par l'API SportSee.
 * Sert de base avant le branchement de l'API réelle (voir services/userService.js).
 *
 * Note : le schéma diffère volontairement entre les deux users pour le champ
 * "score" (todayScore pour 12, score pour 18) — c'est le cas réel constaté sur
 * l'API SportSee, géré par adapters/userAdapter.js.
 */

export const USER_MAIN_DATA = [
  {
    id: 12,
    userInfos: {
      firstName: 'Karl',
      lastName: 'Dovineau',
      age: 31,
    },
    todayScore: 0.12,
    keyData: {
      calorieCount: 1930,
      proteinCount: 155,
      carbohydrateCount: 290,
      lipidCount: 50,
    },
  },
  {
    id: 18,
    userInfos: {
      firstName: 'Cecilia',
      lastName: 'Ratorez',
      age: 34,
    },
    score: 0.3,
    keyData: {
      calorieCount: 2500,
      proteinCount: 90,
      carbohydrateCount: 300,
      lipidCount: 30,
    },
  },
]

export const USER_ACTIVITY = [
  {
    userId: 12,
    sessions: [
      { day: '2020-07-01', kilogram: 80, calories: 240 },
      { day: '2020-07-02', kilogram: 80, calories: 220 },
      { day: '2020-07-03', kilogram: 81, calories: 280 },
      { day: '2020-07-04', kilogram: 80, calories: 500 },
      { day: '2020-07-05', kilogram: 80, calories: 160 },
      { day: '2020-07-06', kilogram: 78, calories: 162 },
      { day: '2020-07-07', kilogram: 78, calories: 390 },
    ],
  },
  {
    userId: 18,
    sessions: [
      { day: '2020-07-01', kilogram: 70, calories: 240 },
      { day: '2020-07-02', kilogram: 69, calories: 220 },
      { day: '2020-07-03', kilogram: 70, calories: 280 },
      { day: '2020-07-04', kilogram: 70, calories: 500 },
      { day: '2020-07-05', kilogram: 69, calories: 160 },
      { day: '2020-07-06', kilogram: 69, calories: 162 },
      { day: '2020-07-07', kilogram: 69, calories: 390 },
    ],
  },
]

export const USER_AVERAGE_SESSIONS = [
  {
    userId: 12,
    sessions: [
      { day: 1, sessionLength: 30 },
      { day: 2, sessionLength: 23 },
      { day: 3, sessionLength: 45 },
      { day: 4, sessionLength: 50 },
      { day: 5, sessionLength: 15 },
      { day: 6, sessionLength: 30 },
      { day: 7, sessionLength: 50 },
    ],
  },
  {
    userId: 18,
    sessions: [
      { day: 1, sessionLength: 40 },
      { day: 2, sessionLength: 55 },
      { day: 3, sessionLength: 30 },
      { day: 4, sessionLength: 40 },
      { day: 5, sessionLength: 60 },
      { day: 6, sessionLength: 20 },
      { day: 7, sessionLength: 15 },
    ],
  },
]

export const USER_PERFORMANCE = [
  {
    userId: 12,
    kind: {
      1: 'cardio',
      2: 'energy',
      3: 'endurance',
      4: 'strength',
      5: 'speed',
      6: 'intensity',
    },
    data: [
      { value: 80, kind: 1 },
      { value: 120, kind: 2 },
      { value: 140, kind: 3 },
      { value: 50, kind: 4 },
      { value: 200, kind: 5 },
      { value: 90, kind: 6 },
    ],
  },
  {
    userId: 18,
    kind: {
      1: 'cardio',
      2: 'energy',
      3: 'endurance',
      4: 'strength',
      5: 'speed',
      6: 'intensity',
    },
    data: [
      { value: 200, kind: 1 },
      { value: 190, kind: 2 },
      { value: 160, kind: 3 },
      { value: 250, kind: 4 },
      { value: 100, kind: 5 },
      { value: 220, kind: 6 },
    ],
  },
]
