import { Link } from 'react-router-dom'
import './Home.css'

const USERS = [
  { id: 12, name: 'Karl' },
  { id: 18, name: 'Cecilia' },
]

function Home() {
  return (
    <main className="home">
      <h1>
        Bienvenue sur <span className="home-brand">SportSee</span>
      </h1>
      <p className="home-subtitle">Choisissez un utilisateur pour accéder à son tableau de bord</p>

      <ul className="home-users">
        {USERS.map((user) => (
          <li key={user.id}>
            <Link to={`/user/${user.id}`} className="home-user-card">
              <span className="home-user-avatar">{user.name.charAt(0)}</span>
              <span className="home-user-name">{user.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default Home
