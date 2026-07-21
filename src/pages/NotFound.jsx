import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>Page introuvable.</p>
      <Link to="/">Retour à l'accueil</Link>
    </main>
  )
}

export default NotFound
