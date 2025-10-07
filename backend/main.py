"""
GaiaNet Backend API Server

FastAPI server that receives environmental data from nodes and serves it to the frontend.

Features:
- POST /data - Receive data from nodes
- GET /get_data - Serve all node data to frontend
- In-memory storage (last 50 readings per node)
- CORS enabled for frontend access
- Health check endpoint
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime
from collections import deque
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration
PORT = int(os.getenv("PORT", "8000"))
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
MAX_READINGS_PER_NODE = 50

# Initialize FastAPI app
app = FastAPI(
    title="GaiaNet API",
    description="Environmental Data Network API",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory data storage
# Structure: { node_id: deque([reading1, reading2, ...]) }
node_data_store: Dict[str, deque] = {}


# Pydantic models for request/response validation
class NodeDataInput(BaseModel):
    """Data received from a node"""
    node_id: str = Field(..., description="Unique node identifier")
    location: str = Field(..., description="Location name")
    latitude: float = Field(..., ge=-90, le=90, description="Latitude")
    longitude: float = Field(..., ge=-180, le=180, description="Longitude")
    temperature: float = Field(..., description="Temperature in Celsius")
    humidity: int = Field(..., ge=0, le=100, description="Humidity percentage")
    air_quality: int = Field(..., ge=0, description="Air Quality Index")
    description: Optional[str] = Field("", description="Weather description")
    timestamp: int = Field(..., description="Unix timestamp")
    
    class Config:
        json_schema_extra = {
            "example": {
                "node_id": "node_1",
                "location": "New York",
                "latitude": 40.7128,
                "longitude": -74.0060,
                "temperature": 22.5,
                "humidity": 65,
                "air_quality": 85,
                "description": "Partly Cloudy",
                "timestamp": 1234567890
            }
        }


class NodeDataOutput(BaseModel):
    """Data served to frontend"""
    node_id: str
    location: str
    latitude: float
    longitude: float
    latest_reading: Dict
    total_readings: int


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    active_nodes: int
    total_readings: int
    timestamp: str


@app.get("/", tags=["General"])
async def root():
    """Root endpoint - API information"""
    return {
        "name": "GaiaNet API",
        "version": "1.0.0",
        "description": "Environmental Data Network API",
        "endpoints": {
            "POST /data": "Submit node data",
            "GET /get_data": "Retrieve all node data",
            "GET /health": "Health check",
            "GET /docs": "API documentation"
        }
    }


@app.post("/data", tags=["Data"], status_code=201)
async def receive_data(data: NodeDataInput):
    """
    Receive environmental data from a node
    
    This endpoint is called by nodes to submit their collected data.
    Data is stored in memory (last 50 readings per node).
    """
    try:
        node_id = data.node_id
        
        # Initialize deque for new nodes
        if node_id not in node_data_store:
            node_data_store[node_id] = deque(maxlen=MAX_READINGS_PER_NODE)
            print(f"🆕 New node registered: {node_id} ({data.location})")
        
        # Store the reading
        reading = data.model_dump()
        node_data_store[node_id].append(reading)
        
        print(f"📊 Data received from {node_id}: {data.temperature}°C, {data.humidity}% humidity, AQI: {data.air_quality}")
        
        return {
            "status": "success",
            "message": f"Data received from {node_id}",
            "readings_stored": len(node_data_store[node_id])
        }
    
    except Exception as e:
        print(f"❌ Error receiving data: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/get_data", response_model=List[NodeDataOutput], tags=["Data"])
async def get_all_data():
    """
    Retrieve all node data for frontend visualization
    
    Returns the latest reading from each active node along with metadata.
    Frontend polls this endpoint every 10 seconds to update the globe.
    """
    try:
        result = []
        
        for node_id, readings in node_data_store.items():
            if readings:  # Only include nodes with data
                latest = readings[-1]  # Most recent reading
                
                result.append({
                    "node_id": node_id,
                    "location": latest["location"],
                    "latitude": latest["latitude"],
                    "longitude": latest["longitude"],
                    "latest_reading": {
                        "temperature": latest["temperature"],
                        "humidity": latest["humidity"],
                        "air_quality": latest["air_quality"],
                        "description": latest.get("description", ""),
                        "timestamp": latest["timestamp"]
                    },
                    "total_readings": len(readings)
                })
        
        return result
    
    except Exception as e:
        print(f"❌ Error retrieving data: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/node/{node_id}", tags=["Data"])
async def get_node_data(node_id: str, limit: int = 10):
    """
    Get historical data for a specific node
    
    Useful for showing trends or historical charts in the frontend.
    """
    if node_id not in node_data_store:
        raise HTTPException(status_code=404, detail=f"Node {node_id} not found")
    
    readings = list(node_data_store[node_id])
    
    # Return most recent 'limit' readings
    return {
        "node_id": node_id,
        "readings": readings[-limit:] if len(readings) > limit else readings,
        "total_readings": len(readings)
    }


@app.get("/health", response_model=HealthResponse, tags=["General"])
async def health_check():
    """
    Health check endpoint
    
    Returns server status and statistics about active nodes and data.
    """
    total_readings = sum(len(readings) for readings in node_data_store.values())
    
    return {
        "status": "healthy",
        "active_nodes": len(node_data_store),
        "total_readings": total_readings,
        "timestamp": datetime.utcnow().isoformat()
    }


@app.delete("/node/{node_id}", tags=["Admin"])
async def delete_node(node_id: str):
    """
    Remove a node and its data (admin endpoint)
    """
    if node_id not in node_data_store:
        raise HTTPException(status_code=404, detail=f"Node {node_id} not found")
    
    del node_data_store[node_id]
    
    return {
        "status": "success",
        "message": f"Node {node_id} deleted"
    }


@app.on_event("startup")
async def startup_event():
    """Run on server startup"""
    print("\n" + "="*60)
    print("🌍 GaiaNet Backend API Server")
    print("="*60)
    print(f"🚀 Server starting on port {PORT}")
    print(f"📝 API docs: http://localhost:{PORT}/docs")
    print(f"🔗 CORS origins: {', '.join(CORS_ORIGINS)}")
    print(f"💾 Storage: In-memory ({MAX_READINGS_PER_NODE} readings/node)")
    print("="*60 + "\n")


@app.on_event("shutdown")
async def shutdown_event():
    """Run on server shutdown"""
    print("\n⛔ Server shutting down...")
    print(f"📊 Final stats: {len(node_data_store)} nodes, "
          f"{sum(len(r) for r in node_data_store.values())} total readings")


if __name__ == "__main__":
    import uvicorn
    
    # Run the server
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=PORT,
        reload=True,  # Auto-reload on code changes (dev only)
        log_level="info"
    )

