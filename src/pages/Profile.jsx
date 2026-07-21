import { Link, useParams } from 'react-router-dom'
import { useUserData } from '../hooks/useUserData'
import ActivityChart from '../components/ActivityChart/ActivityChart'
import AverageSessionsChart from '../components/AverageSessionsChart/AverageSessionsChart'
import PerformanceChart from '../components/PerformanceChart/PerformanceChart'
import ScoreChart from '../components/ScoreChart/ScoreChart'
import NutritionCards from '../components/KeyDataCard/NutritionCards'
import './Profile.css'

function Profile() {
  const { id } = useParams()
  const { data, loading, error } = useUserData(id)
  console.log(data)

  if (loading) {
    return (
      <main className="profile-state">
        <p>Chargement...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="profile-state">
        <div className="profile-error">
          <span className="profile-error-icon">⚠️</span>
          <h1>Oups, une erreur est survenue</h1>
          <p className="profile-error-message">{error.message}</p>
          <Link to="/" className="profile-error-link">
            Retour à l'accueil
          </Link>
        </div>
      </main>
    )
  }

  const { mainData, activity, averageSessions, performance } = data

  return (
    <main className="profile">
      <h1>
        Bonjour <span className="profile-firstname">{mainData.firstName}</span>
      </h1>
      <p className="profile-subtitle">
        Félicitation ! Vous avez explosé vos objectifs hier 👏
      </p>

      <div className="profile-grid">
        <div className="profile-charts">
          <ActivityChart sessions={activity.sessions} />

          <div className="profile-charts-row">
            <AverageSessionsChart sessions={averageSessions.sessions} />
            <PerformanceChart data={performance.data} />
            <ScoreChart score={mainData.score} />
          </div>
        </div>

        <NutritionCards keyData={mainData.keyData} />
      </div>
    </main>
  )
}

export default Profile
