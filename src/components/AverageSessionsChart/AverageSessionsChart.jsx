import PropTypes from 'prop-types'
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { COMPACT_VIEWPORT_QUERY } from '../../hooks/breakpoints'
import './AverageSessionsChart.css'

const DAY_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  return (
    <div className="average-sessions-tooltip">
      <p>{payload[0].value}min</p>
    </div>
  )
}

CustomTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.array,
}

function AverageSessionsChart({ sessions }) {
  const isCompact = useMediaQuery(COMPACT_VIEWPORT_QUERY)

  return (
    <section className="average-sessions-chart">
      <h2>Durée moyenne des sessions</h2>

      <ResponsiveContainer width="100%" height={isCompact ? 150 : 200}>
        <LineChart
          data={sessions}
          margin={{ top: 60, right: isCompact ? 12 : 0, left: isCompact ? 12 : 0, bottom: 0 }}
        >
          {/* interval={0} force l'affichage des 7 jours : Recharts masque sinon les
              ticks qu'il croit se chevaucher sur un graphique étroit (ici les labels
              sont de simples lettres, donc aucun risque réel de chevauchement). */}
          <XAxis
            dataKey="day"
            tickFormatter={(day) => DAY_LABELS[day - 1]}
            axisLine={false}
            tickLine={false}
            interval={0}
            stroke="rgba(255, 255, 255, 0.6)"
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 40 }}
          />
          <Line
            type="monotone"
            dataKey="sessionLength"
            stroke="#fff"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, stroke: 'rgba(255, 255, 255, 0.4)', strokeWidth: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  )
}

AverageSessionsChart.propTypes = {
  sessions: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.number.isRequired,
      sessionLength: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default AverageSessionsChart
