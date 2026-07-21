import PropTypes from 'prop-types'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { COMPACT_VIEWPORT_QUERY } from '../../hooks/breakpoints'
import './PerformanceChart.css'

function PerformanceChart({ data }) {
  const isCompact = useMediaQuery(COMPACT_VIEWPORT_QUERY)

  return (
    <section className="performance-chart">
      <ResponsiveContainer width="100%" height={isCompact ? 190 : 260}>
        <RadarChart data={data} outerRadius={isCompact ? '50%' : '65%'}>
          <PolarGrid stroke="#fff" />
          <PolarAngleAxis
            dataKey="subject"
            stroke="#fff"
            tick={{ fill: '#fff', fontSize: 12 }}
          />
          <Radar dataKey="value" fill="#e60000" fillOpacity={0.7} stroke="none" />
        </RadarChart>
      </ResponsiveContainer>
    </section>
  )
}

PerformanceChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      subject: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default PerformanceChart
