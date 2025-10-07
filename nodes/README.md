# GaiaNet Node - Environmental Data Collector

This is a Dockerized data collector node that fetches real-time environmental data and sends it to the GaiaNet backend.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys and settings

# Run the node
python node.py
```

### Docker Deployment

```bash
# Build image
docker build -t gaianet-node .

# Run container
docker run -d \
  -e NODE_ID=node_1 \
  -e LOCATION="San Francisco" \
  -e LATITUDE=37.7749 \
  -e LONGITUDE=-122.4194 \
  -e BACKEND_URL=http://your-backend-url:8000 \
  -e OPENWEATHER_API_KEY=your_key \
  gaianet-node
```

## 🌐 NodeOps Deployment

1. **Push to Docker Hub**:
```bash
docker tag gaianet-node:latest yourusername/gaianet-node:latest
docker push yourusername/gaianet-node:latest
```

2. **Create NodeOps App**:
   - Use image: `yourusername/gaianet-node:latest`
   - Set environment variables in NodeOps dashboard
   - Deploy globally!

3. **Environment Variables to Set**:
   - `NODE_ID`: Unique identifier for this node
   - `LOCATION`: City/location name
   - `LATITUDE`: Geographic latitude
   - `LONGITUDE`: Geographic longitude
   - `BACKEND_URL`: Your deployed backend URL
   - `OPENWEATHER_API_KEY`: Your API key
   - `AIRVISUAL_API_KEY`: Your API key (optional)

## 🔑 API Keys

### OpenWeatherMap (Required)
1. Sign up: https://openweathermap.org/
2. Get free API key (60 calls/min)
3. Add to `.env` as `OPENWEATHER_API_KEY`

### IQAir AirVisual (Optional)
1. Sign up: https://www.iqair.com/air-pollution-data-api
2. Get free API key
3. Add to `.env` as `AIRVISUAL_API_KEY`

## ⛓️ Blockchain Integration

To enable blockchain logging:

```env
BLOCKCHAIN_ENABLED=true
CONTRACT_ADDRESS=0xYourContractAddress
PRIVATE_KEY=0xYourPrivateKey
RPC_URL=https://rpc-mumbai.maticvigil.com
```

## 📊 Data Format

Each reading sent to backend:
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

## 🔧 Configuration

All settings via environment variables (see `.env.example`).

## 📝 Notes

- Node runs continuously, sending data every 15 seconds (configurable)
- Falls back to mock data if API keys not provided
- Handles network errors gracefully
- Optional blockchain logging for data immutability

