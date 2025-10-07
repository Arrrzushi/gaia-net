/**
 * Header Component
 * 
 * Top navigation bar with GaiaNet branding and stats
 */

import './Header.css'

const Header = ({ nodeCount, lastUpdate }) => {
  const formatLastUpdate = () => {
    if (!lastUpdate) return 'Never'
    
    const now = new Date()
    const diff = Math.floor((now - lastUpdate) / 1000) // seconds
    
    if (diff < 60) return `${diff}s ago`
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    return lastUpdate.toLocaleTimeString()
  }

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🌍</span>
          <span className="logo-text">GaiaNet</span>
        </div>
        <div className="tagline">Decentralized Environmental Data Network</div>
      </div>
      
      <div className="header-right">
        <div className="stat">
          <span className="stat-label">Active Nodes</span>
          <span className="stat-value">{nodeCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Last Update</span>
          <span className="stat-value update-indicator">
            <span className="pulse-dot"></span>
            {formatLastUpdate()}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header

