/**
 * InfoPanel Component
 * 
 * Detailed information panel shown when a node is clicked
 * Displays comprehensive environmental data and metadata
 */

import './InfoPanel.css'

const InfoPanel = ({ node, onClose }) => {
  if (!node) return null

  const { latest_reading } = node

  /**
   * Get air quality description
   */
  const getAQIDescription = (aqi) => {
    if (aqi <= 50) return { level: 'Good', color: '#00ff00', advice: 'Air quality is satisfactory' }
    if (aqi <= 100) return { level: 'Moderate', color: '#ffff00', advice: 'Acceptable for most people' }
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#ff9900', advice: 'Sensitive groups may be affected' }
    if (aqi <= 200) return { level: 'Unhealthy', color: '#ff0000', advice: 'Everyone may experience effects' }
    if (aqi <= 300) return { level: 'Very Unhealthy', color: '#9900ff', advice: 'Health alert for everyone' }
    return { level: 'Hazardous', color: '#990000', advice: 'Health warning of emergency conditions' }
  }

  /**
   * Format timestamp
   */
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleString()
  }

  const aqiInfo = getAQIDescription(latest_reading.air_quality)

  return (
    <div className="info-panel-overlay" onClick={onClose}>
      <div className="info-panel" onClick={e => e.stopPropagation()}>
        {/* Close button */}
        <button className="close-btn" onClick={onClose}>×</button>

        {/* Header */}
        <div className="panel-header">
          <h2>{node.location}</h2>
          <div className="coordinates">
            {node.latitude.toFixed(4)}°, {node.longitude.toFixed(4)}°
          </div>
          <div className="node-badge">{node.node_id}</div>
        </div>

        {/* Main Data */}
        <div className="panel-body">
          <div className="data-grid">
            {/* Temperature */}
            <div className="data-card">
              <div className="data-icon">🌡️</div>
              <div className="data-content">
                <div className="data-label">Temperature</div>
                <div className="data-value">
                  {latest_reading.temperature.toFixed(1)}°C
                </div>
                <div className="data-sub">
                  {(latest_reading.temperature * 9/5 + 32).toFixed(1)}°F
                </div>
              </div>
            </div>

            {/* Humidity */}
            <div className="data-card">
              <div className="data-icon">💧</div>
              <div className="data-content">
                <div className="data-label">Humidity</div>
                <div className="data-value">{latest_reading.humidity}%</div>
                <div className="data-sub">
                  {latest_reading.humidity < 30 ? 'Low' : 
                   latest_reading.humidity > 60 ? 'High' : 'Normal'}
                </div>
              </div>
            </div>

            {/* Air Quality */}
            <div className="data-card">
              <div className="data-icon">🌫️</div>
              <div className="data-content">
                <div className="data-label">Air Quality</div>
                <div className="data-value" style={{ color: aqiInfo.color }}>
                  {latest_reading.air_quality}
                </div>
                <div className="data-sub">{aqiInfo.level}</div>
              </div>
            </div>
          </div>

          {/* Weather Description */}
          {latest_reading.description && (
            <div className="weather-description">
              <div className="description-icon">☁️</div>
              <div>{latest_reading.description}</div>
            </div>
          )}

          {/* AQI Alert */}
          <div className="aqi-alert" style={{ borderColor: aqiInfo.color }}>
            <div className="alert-header" style={{ color: aqiInfo.color }}>
              {aqiInfo.level}
            </div>
            <div className="alert-body">{aqiInfo.advice}</div>
          </div>

          {/* Metadata */}
          <div className="metadata">
            <div className="meta-row">
              <span className="meta-label">Last Updated:</span>
              <span className="meta-value">{formatTimestamp(latest_reading.timestamp)}</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Total Readings:</span>
              <span className="meta-value">{node.total_readings}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="panel-footer">
          <div className="footer-info">
            🔗 Data refreshes every 10 seconds
          </div>
        </div>
      </div>
    </div>
  )
}

export default InfoPanel

