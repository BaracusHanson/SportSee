import PropTypes from 'prop-types'
import KeyDataCard from './KeyDataCard'
import './NutritionCards.css'
import calorieIcon from '../../assets/calories-icon.png'
import proteinIcon from '../../assets/protein-icon.png'
import carbsIcon from '../../assets/carbs-icon.png'
import fatIcon from '../../assets/fat-icon.png'

const ICONS = {
  calorie: <img src={calorieIcon} alt="" />,
  protein: <img src={proteinIcon} alt="" />,
  carbohydrate: <img src={carbsIcon} alt="" />,
  lipid: <img src={fatIcon} alt="" />,
}

function NutritionCards({ keyData }) {
  return (
    <div className="nutrition-cards">
      <KeyDataCard
        icon={ICONS.calorie}
        value={keyData.calorieCount}
        unit="kCal"
        label="Calories"
      />
      <KeyDataCard
        icon={ICONS.protein}
        value={keyData.proteinCount}
        unit="g"
        label="Protéines"
      />
      <KeyDataCard
        icon={ICONS.carbohydrate}
        value={keyData.carbohydrateCount}
        unit="g"
        label="Glucides"
      />
      <KeyDataCard
        icon={ICONS.lipid}
        value={keyData.lipidCount}
        unit="g"
        label="Lipides"
      />
    </div>
  )
}

NutritionCards.propTypes = {
  keyData: PropTypes.shape({
    calorieCount: PropTypes.number.isRequired,
    proteinCount: PropTypes.number.isRequired,
    carbohydrateCount: PropTypes.number.isRequired,
    lipidCount: PropTypes.number.isRequired,
  }).isRequired,
}

export default NutritionCards
