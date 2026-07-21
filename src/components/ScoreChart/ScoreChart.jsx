import PropTypes from 'prop-types'
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { COMPACT_VIEWPORT_QUERY } from '../../hooks/breakpoints'
import './ScoreChart.css'

function ScoreChart({ score }) {
  const isCompact = useMediaQuery(COMPACT_VIEWPORT_QUERY)
  const data = [{ value: score * 100, fill: '#e60000' }]

  return (
    <section className="score-chart">
      <h2>Score</h2>

      <div className="score-chart-body">
        <ResponsiveContainer width="100%" height={isCompact ? 160 : 220}>
          <RadialBarChart
            data={data}
            innerRadius="70%"
            outerRadius="80%"
            startAngle={90}
            endAngle={360}
            barSize={10}
          >
            {/* Sans cet axe, Recharts calcule l'échelle de l'arc à partir de l'unique
                point de données lui-même (domaine [0, value]), donc la barre remplit
                toujours 100% de son propre intervalle. domain=[0,100] fixe l'échelle
                réelle pour que l'arc soit proportionnel au score. */}
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#fbfbfb' }} />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="score-chart-label">
          <p className="score-chart-value">{Math.round(score * 100)}%</p>
          <p className="score-chart-caption">de votre objectif</p>
        </div>
      </div>
    </section>
  )
}

ScoreChart.propTypes = {
  score: PropTypes.number.isRequired,
}

export default ScoreChart
