import './Sidebar.css'
import YogaIcon from '../../assets/Yoga.png'
import SwimIcon from '../../assets/Swimming.png'
import BikeIcon from '../../assets/Cycling.png'
import WeightIcon from '../../assets/Weightlifting.png'
const ICONS = [
  YogaIcon,
  SwimIcon,
  BikeIcon,
  WeightIcon

]

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className='sidebar-nav'>
        <ul className="sidebar-icons">
          {ICONS.map((icon, index) => (
            <li key={index}>
              <button type="button" aria-label={`Activité ${index + 1}`}>
                <img src={icon} alt={`Activité ${index + 1}`} />
              </button>
            </li>
            
          ))}
        </ul>
      </nav>
      <p className="sidebar-copyright">Copyright, SportSee 2020</p>
    </aside>
  )
}

export default Sidebar
