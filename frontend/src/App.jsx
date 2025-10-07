/**
 * GaiaNet Frontend Application
 * 
 * Main application component that renders the 3D globe visualization
 * with real-time environmental data from GaiaNet nodes.
 * 
 * Based on globe.gl World Population example:
 * https://github.com/vasturiano/globe.gl/tree/master/example/world-population
 */

import { useState, useEffect } from 'react'
import Globe from './components/Globe'
import Header from './components/Header'
import InfoPanel from './components/InfoPanel'
import NodeStats from './components/NodeStats'
import './App.css'

// Backend API URL (configure in .env)
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'
const UPDATE_INTERVAL = 10000 // 10 seconds

function App() {
  const [nodeData, setNodeData] = useState([])
  const [selectedNode, setSelectedNode] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  /**
   * Fetch node data from backend
   * Runs every 10 seconds to keep data fresh
   */
  const fetchNodeData = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/get_data`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      // Transform data for globe.gl format
      const transformedData = data.map(node => ({
        ...node,
        // Add display properties
        size: 0.5,
        color: getNodeColor(node.latest_reading.air_quality),
        altitude: 0.015
      }))
      
      setNodeData(transformedData)
      setLastUpdate(new Date())
      setIsLoading(false)
      setError(null)
      
      console.log(`✅ Fetched data for ${data.length} nodes`)
    } catch (err) {
      console.error('❌ Error fetching node data:', err)
      setError(err.message)
      setIsLoading(false)
    }
  }

  /**
   * Get node color based on air quality
   * Green = good, Yellow = moderate, Red = poor
   */
  const getNodeColor = (aqi) => {
    if (aqi <= 50) return '#00ff00'      // Good (green)
    if (aqi <= 100) return '#ffff00'     // Moderate (yellow)
    if (aqi <= 150) return '#ff9900'     // Unhealthy for sensitive (orange)
    if (aqi <= 200) return '#ff0000'     // Unhealthy (red)
    return '#9900ff'                      // Very unhealthy (purple)
  }

  /**
   * Handle node click on globe
   */
  const handleNodeClick = (node) => {
    console.log('Node clicked:', node)
    setSelectedNode(node)
  }

  /**
   * Close info panel
   */
  const closeInfoPanel = () => {
    setSelectedNode(null)
  }

  // Fetch data on mount and set up polling
  useEffect(() => {
    fetchNodeData() // Initial fetch
    
    // Poll backend every 10 seconds
    const interval = setInterval(fetchNodeData, UPDATE_INTERVAL)
    
    return () => clearInterval(interval) // Cleanup
  }, [])

  return (
    <div className="app">
      {/* Header with title and branding */}
      <Header nodeCount={nodeData.length} lastUpdate={lastUpdate} />
      
      {/* Loading state */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Loading GaiaNet...</p>
        </div>
      )}
      
      {/* Error state */}
      {error && (
        <div className="error-banner">
          <p>⚠️ Error connecting to backend: {error}</p>
          <p>Make sure the backend is running on {BACKEND_URL}</p>
        </div>
      )}
      
      {/* 3D Globe Visualization */}
      <Globe 
        nodeData={nodeData} 
        onNodeClick={handleNodeClick}
      />
      
      {/* Node statistics panel */}
      <NodeStats nodes={nodeData} />
      
      {/* Info panel when node is selected */}
      {selectedNode && (
        <InfoPanel 
          node={selectedNode} 
          onClose={closeInfoPanel}
        />
      )}
    </div>
  )
}

export default App

