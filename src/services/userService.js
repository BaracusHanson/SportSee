/**
 * Couche d'accès aux données utilisateur. Seul endroit du projet qui choisit
 * la source des données — les composants et hooks ne connaissent que les
 * fonctions exportées en bas de ce fichier, qui retournent toujours des
 * données déjà normalisées (voir adapters/userAdapter.js).
 *
 * Bascule mock/API réelle via la variable d'env VITE_USE_MOCK (voir .env) :
 * mettre à "false" et lancer le backend NodeJS (voir README) pour utiliser
 * les vraies données. Le changement se fait uniquement ici, en choisissant
 * quelle UserDataSource injecter dans UserService — ni l'adaptateur ni les
 * composants n'ont besoin de savoir d'où viennent les données.
 */
import { UserAdapter } from '../adapters/userAdapter'
import { MockUserDataSource, ApiUserDataSource } from './userDataSources'

export class UserService {
  /**
   * @param {MockUserDataSource | ApiUserDataSource} dataSource
   * @param {UserAdapter} [adapter]
   */
  constructor(dataSource, adapter = new UserAdapter()) {
    this.dataSource = dataSource
    this.adapter = adapter
  }

  async getUserMainData(id) {
    const raw = await this.dataSource.getUserMainData(id)
    return this.adapter.normalizeMainData(raw)
  }

  async getUserActivity(id) {
    const raw = await this.dataSource.getUserActivity(id)
    return this.adapter.normalizeActivity(raw)
  }

  async getUserAverageSessions(id) {
    const raw = await this.dataSource.getUserAverageSessions(id)
    return this.adapter.normalizeAverageSessions(raw)
  }

  async getUserPerformance(id) {
    const raw = await this.dataSource.getUserPerformance(id)
    return this.adapter.normalizePerformance(raw)
  }
}

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'false'
const dataSource = USE_MOCK ? new MockUserDataSource() : new ApiUserDataSource()
const userService = new UserService(dataSource)

export default userService

/** @param {number|string} id */
export function getUserMainData(id) {
  return userService.getUserMainData(id)
}

/** @param {number|string} id */
export function getUserActivity(id) {
  return userService.getUserActivity(id)
}

/** @param {number|string} id */
export function getUserAverageSessions(id) {
  return userService.getUserAverageSessions(id)
}

/** @param {number|string} id */
export function getUserPerformance(id) {
  return userService.getUserPerformance(id)
}
