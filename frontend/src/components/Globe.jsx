/**
 * Globe Component
 * 
 * 3D globe visualization using globe.gl from CDN
 * Based on the exact World Population example implementation
 * 
 * Features:
 * - Interactive 3D Earth with exact globe.gl styling
 * - Animated node markers (glowing, pulsing)
 * - Click to view node details
 * - Auto-rotation
 * - Responsive sizing
 */

import React, { useEffect, useRef } from 'react'
import './Globe.css'

const Globe = ({ nodeData, onNodeClick }) => {
  const globeRef = useRef(null)
  const globeInstance = useRef(null)

  useEffect(() => {
    if (!globeRef.current) return

    // Wait for globe.gl to load from CDN
    const initGlobe = () => {
      if (!window.Globe) {
        setTimeout(initGlobe, 100)
        return
      }

      console.log('🌍 Initializing globe.gl...')

      // Initialize globe.gl exactly like the examples
      const globe = new window.Globe(globeRef.current)
        .globeImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg')
        .bumpImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png')
        .backgroundImageUrl('https://cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png')
        .showAtmosphere(true)
        .atmosphereColor('#00ff88')
        .atmosphereAltitude(0.15)
        .enablePointerInteraction(true)

      globeInstance.current = globe

      // Add auto-rotation like in the world population example
      globe.controls().autoRotate = true
      globe.controls().autoRotateSpeed = 0.6

      // Set initial view
      globe.pointOfView({ altitude: 2.5 })

      console.log('✅ Globe initialized successfully')
    }

    // Start initialization
    initGlobe()

    return () => {
      if (globeInstance.current) {
        globeInstance.current._destructor()
      }
    }
  }, [])

  useEffect(() => {
    if (!globeInstance.current || !nodeData || !nodeData.length) return

    console.log('🌍 Updating globe with', nodeData.length, 'nodes')

    // Convert node data to globe.gl format - exactly like the basic example
    const pointsData = nodeData.map(node => ({
      lat: node.latitude,
      lng: node.longitude,
      size: 0.8, // Size of the point
      color: getNodeColor(node.latest_reading.air_quality),
      nodeId: node.node_id,
      location: node.location,
      temperature: node.latest_reading.temperature,
      humidity: node.latest_reading.humidity,
      airQuality: node.latest_reading.air_quality,
      timestamp: node.latest_reading.timestamp
    }))

    // Configure points exactly like the basic example
    globeInstance.current
      .pointsData(pointsData)
      .pointAltitude('size')
      .pointColor('color')
      .pointRadius(1.2)
      .pointsMerge(false)
      .onPointClick((point) => {
        console.log('🖱️ Node clicked:', point)
        if (onNodeClick) {
          const nodeData = {
            node_id: point.nodeId,
            location: point.location,
            latest_reading: {
              temperature: point.temperature,
              humidity: point.humidity,
              air_quality: point.airQuality,
              timestamp: point.timestamp
            }
          }
          onNodeClick(nodeData)
        }
      })

    // Add rings for visual effect (pulsing rings around nodes)
    globeInstance.current
      .ringsData(pointsData)
      .ringLat('lat')
      .ringLng('lng')
      .ringMaxRadius(2)
      .ringPropagationSpeed(2)
      .ringRepeatPeriod(2000)
      .ringColor('color')

  }, [nodeData, onNodeClick])

  const getNodeColor = (aqi) => {
    // Color based on air quality index
    if (aqi <= 50) return '#00ff88' // Good - Green
    if (aqi <= 100) return '#ffff00' // Moderate - Yellow
    if (aqi <= 150) return '#ff8800' // Unhealthy for Sensitive - Orange
    if (aqi <= 200) return '#ff0000' // Unhealthy - Red
    if (aqi <= 300) return '#8800ff' // Very Unhealthy - Purple
    return '#000000' // Hazardous - Black
  }

  return (
    <div className="globe-container">
      <div ref={globeRef} className="globe" />
    </div>
  )
}

export default Globe