import PropTypes from 'prop-types'
import './KeyDataCard.css'

function KeyDataCard({ icon, value, unit, label }) {
  return (
    <div className="key-data-card">
      <div className="key-data-card-icon">{icon}</div>
      <div>
        <p className="key-data-card-value">
          {value}
          {unit}
        </p>
        <p className="key-data-card-label">{label}</p>
      </div>
    </div>
  )
}

KeyDataCard.propTypes = {
  icon: PropTypes.node.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  unit: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
}

export default KeyDataCard
