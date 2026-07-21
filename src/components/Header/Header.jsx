import { Link } from 'react-router-dom'
import './Header.css'
import logo from '../../assets/logo.png'

const NAV_LINKS = ['Accueil', 'Profil', 'Réglage', 'Communauté']

function Header() {
  return (
    <header className="header">
      <Link to="/">
        <img className='header-logo' src={logo} alt="SportSee" />
      </Link>
      <nav>
        <ul className="header-nav">
          {NAV_LINKS.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
