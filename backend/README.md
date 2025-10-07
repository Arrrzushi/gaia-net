# GaiaNet Backend API

FastAPI server that receives environmental data from nodes and serves it to the frontend visualization.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
```

The server will start on `http://localhost:8000`

### Docker Deployment

```bash
# Build image
docker build -t gaianet-backend .

# Run container
docker run -d -p 8000:8000 gaianet-backend
```

## 📡 API Endpoints

### POST `/data`
Submit environmental data from a node.

**Request Body:**
```json
{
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
```

**Response:**
```json
{
  "status": "success",
  "message": "Data received from node_1",
  "readings_stored": 15
}
```

### GET `/get_data`
Retrieve all node data for frontend visualization.

**Response:**
```json
[
  {
    "node_id": "node_1",
    "location": "New York",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "latest_reading": {
      "temperature": 22.5,
      "humidity": 65,
      "air_quality": 85,
      "description": "Partly Cloudy",
      "timestamp": 1234567890
    },
    "total_readings": 15
  }
]
```

### GET `/node/{node_id}`
Get historical data for a specific node.

**Query Parameters:**
- `limit`: Number of recent readings to return (default: 10)

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "active_nodes": 5,
  "total_readings": 150,
  "timestamp": "2024-01-01T12:00:00"
}
```

### DELETE `/node/{node_id}`
Remove a node and its data (admin endpoint).

## 📝 Interactive API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🌐 Deployment Options

### Render
1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python main.py`

### Railway
1. Create a new project
2. Deploy from GitHub
3. Railway auto-detects Python and runs the app

### Vercel (with serverless)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

### Docker-based platforms
Push the Docker image to any container platform (Fly.io, Digital Ocean, etc.)

## 💾 Data Storage

- **Current**: In-memory storage (last 50 readings per node)
- **Scalable**: Easy to swap for MongoDB, PostgreSQL, Redis, etc.

To add MongoDB:
```python
from motor.motor_asyncio import AsyncIOMotorClient

@app.on_event("startup")
async def startup_db():
    app.mongodb_client = AsyncIOMotorClient(MONGODB_URI)
    app.mongodb = app.mongodb_client.gaianet
```

## 🔧 Environment Variables

Create a `.env` file:
```env
PORT=8000
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

## 📊 Performance

- Handles 1000+ requests/second
- In-memory storage is fast but not persistent
- For production, use Redis or database for persistence

## 🔒 Security

Current setup is for development/hackathon. For production:
- Add authentication (API keys, JWT)
- Restrict CORS origins
- Rate limiting
- Input validation (already using Pydantic)
- HTTPS only

## 🧪 Testing

```bash
# Test POST endpoint
curl -X POST http://localhost:8000/data \
  -H "Content-Type: application/json" \
  -d '{
    "node_id": "test_node",
    "location": "Test City",
    "latitude": 0.0,
    "longitude": 0.0,
    "temperature": 25.0,
    "humidity": 70,
    "air_quality": 50,
    "timestamp": 1234567890
  }'

# Test GET endpoint
curl http://localhost:8000/get_data
```

