/**
 * Sources de données interchangeables pour UserService : chacune expose la même
 * interface (getUserMainData, getUserActivity, getUserAverageSessions,
 * getUserPerformance) et retourne des données BRUTES, non normalisées —
 * la normalisation est toujours faite séparément par UserAdapter.
 */
import api from './api'
import {
  USER_MAIN_DATA,
  USER_ACTIVITY,
  USER_AVERAGE_SESSIONS,
  USER_PERFORMANCE,
} from '../mocks'

function findMockOrThrow(collection, id, key = 'id') {
  const entry = collection.find((item) => item[key] === Number(id))
  if (!entry) {
    throw new Error(`Aucune donnée mockée pour l'utilisateur ${id}`)
  }
  return entry
}

export class MockUserDataSource {
  async getUserMainData(id) {
    return findMockOrThrow(USER_MAIN_DATA, id)
  }

  async getUserActivity(id) {
    return findMockOrThrow(USER_ACTIVITY, id, 'userId')
  }

  async getUserAverageSessions(id) {
    return findMockOrThrow(USER_AVERAGE_SESSIONS, id, 'userId')
  }

  async getUserPerformance(id) {
    return findMockOrThrow(USER_PERFORMANCE, id, 'userId')
  }
}

export class ApiUserDataSource {
  async getUserMainData(id) {
    const { data } = await api.get(`/user/${id}`)
    return data.data
  }

  async getUserActivity(id) {
    const { data } = await api.get(`/user/${id}/activity`)
    return data.data
  }

  async getUserAverageSessions(id) {
    const { data } = await api.get(`/user/${id}/average-sessions`)
    return data.data
  }

  async getUserPerformance(id) {
    const { data } = await api.get(`/user/${id}/performance`)
    return data.data
  }
}
