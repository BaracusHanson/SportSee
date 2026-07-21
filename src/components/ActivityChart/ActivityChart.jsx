import PropTypes from 'prop-types'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { COMPACT_VIEWPORT_QUERY } from '../../hooks/breakpoints'
import './ActivityChart.css'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const [weight, calories] = payload

  return (
    <div className="activity-chart-tooltip">
      <p>{weight.value}kg</p>
      <p>{calories.value}Kcal</p>
    </div>
  )
}

CustomTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.array,
}

function ActivityChart({ sessions }) {
  const isCompact = useMediaQuery(COMPACT_VIEWPORT_QUERY)

  return (
    <section className="activity-chart">
      <div className="activity-chart-header">
        <h2>Activité quotidienne</h2>
        <ul className="activity-chart-legend">
          <li>
            <span className="dot dot-black" /> Poids (kg)
          </li>
          <li>
            <span className="dot dot-red" /> Calories brûlées (kCal)
          </li>
        </ul>
      </div>

      <ResponsiveContainer width="100%" height={isCompact ? 170 : 250}>
        <BarChart data={sessions} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            tickMargin={15}
            stroke="#9b9eac"
          />
          {/* Poids et calories utilisent deux axes Y indépendants (kilogram visible,
              calories caché) : leurs échelles n'ont rien de comparable et un axe
              partagé écraserait l'une des deux séries. */}
          <YAxis
            yAxisId="kilogram"
            orientation="right"
            axisLine={false}
            tickLine={false}
            domain={['dataMin - 3', 'dataMax + 3']}
            allowDecimals={false}
          />
          <YAxis yAxisId="calories" hide domain={[0, 'dataMax + 100']} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: '#c4c4c4', opacity: 0.5 }}
          />
          <Bar
            yAxisId="kilogram"
            dataKey="kilogram"
            fill="#282d30"
            radius={[3, 3, 0, 0]}
            barSize={7}
          />
          <Bar
            yAxisId="calories"
            dataKey="calories"
            fill="#e60000"
            radius={[3, 3, 0, 0]}
            barSize={7}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  )
}

ActivityChart.propTypes = {
  sessions: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.number.isRequired,
      kilogram: PropTypes.number.isRequired,
      calories: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default ActivityChart
