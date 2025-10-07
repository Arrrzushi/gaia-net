/**
 * NodeStats Component
 * 
 * Bottom panel showing aggregate statistics across all nodes
 */

import './NodeStats.css'

const NodeStats = ({ nodes }) => {
  if (!nodes || nodes.length === 0) {
    return null
  }

  /**
   * Calculate average temperature
   */
  const avgTemp = nodes.reduce((sum, node) => 
    sum + node.latest_reading.temperature, 0) / nodes.length

  /**
   * Calculate average humidity
   */
  const avgHumidity = nodes.reduce((sum, node) => 
    sum + node.latest_reading.humidity, 0) / nodes.length

  /**
   * Calculate average AQI
   */
  const avgAQI = nodes.reduce((sum, node) => 
    sum + node.latest_reading.air_quality, 0) / nodes.length

  /**
   * Find hottest location
   */
  const hottestNode = nodes.reduce((max, node) => 
    node.latest_reading.temperature > max.latest_reading.temperature ? node : max
  )

  /**
   * Find coldest location
   */
  const coldestNode = nodes.reduce((min, node) => 
    node.latest_reading.temperature < min.latest_reading.temperature ? node : min
  )

  return (
    <div className="node-stats">
      <div className="stats-grid">
        {/* Average Temperature */}
        <div className="stat-item">
          <div className="stat-icon">🌡️</div>
          <div className="stat-content">
            <div className="stat-title">Avg Temperature</div>
            <div className="stat-number">{avgTemp.toFixed(1)}°C</div>
          </div>
        </div>

        {/* Average Humidity */}
        <div className="stat-item">
          <div className="stat-icon">💧</div>
          <div className="stat-content">
            <div className="stat-title">Avg Humidity</div>
            <div className="stat-number">{avgHumidity.toFixed(0)}%</div>
          </div>
        </div>

        {/* Average AQI */}
        <div className="stat-item">
          <div className="stat-icon">🌫️</div>
          <div className="stat-content">
            <div className="stat-title">Avg Air Quality</div>
            <div className="stat-number">{avgAQI.toFixed(0)}</div>
          </div>
        </div>

        {/* Hottest */}
        <div className="stat-item highlight">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <div className="stat-title">Hottest</div>
            <div className="stat-number">
              {hottestNode.location}
            </div>
            <div className="stat-sub">
              {hottestNode.latest_reading.temperature.toFixed(1)}°C
            </div>
          </div>
        </div>

        {/* Coldest */}
        <div className="stat-item highlight">
          <div className="stat-icon">❄️</div>
          <div className="stat-content">
            <div className="stat-title">Coldest</div>
            <div className="stat-number">
              {coldestNode.location}
            </div>
            <div className="stat-sub">
              {coldestNode.latest_reading.temperature.toFixed(1)}°C
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NodeStats

