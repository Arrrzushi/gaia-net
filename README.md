<div align="center">

# 🌍 GaiaNet
### *Decentralized Environmental Data Network*

[![Built with React](https://img.shields.io/badge/Built%20with-React-61dafb?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Powered by FastAPI](https://img.shields.io/badge/Powered%20by-FastAPI-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![3D Globe Visualization](https://img.shields.io/badge/3D%20Visualization-globe.gl-ff6b6b?style=for-the-badge)](https://github.com/vasturiano/globe.gl)
[![Blockchain Ready](https://img.shields.io/badge/Blockchain-Ready-8b5cf6?style=for-the-badge&logo=ethereum)](https://ethereum.org/)

*A real-time, decentralized network monitoring environmental data across the globe*

---

</div>

## 🚀 **The Future of Environmental Monitoring**

GaiaNet revolutionizes environmental data collection through a **decentralized network of IoT nodes** that stream real-time climate and air quality data to an immersive **3D globe visualization**. Built for the NodeOps Proof of Build Hackathon, this system demonstrates the power of distributed infrastructure in combating climate change.

<div align="center">

![GaiaNet Demo](https://img.shields.io/badge/🎯_Live_Demo-http://localhost:3000-00ff88?style=for-the-badge)

</div>

---

## ✨ **Key Features**

<table>
<tr>
<td width="50%">

### 🌐 **Real-Time 3D Visualization**
- **Interactive globe** powered by globe.gl
- **Dynamic node markers** with air quality color coding
- **Pulsing animations** and atmospheric effects
- **Click interactions** for detailed data exploration

### 📊 **Environmental Monitoring**
- **Temperature** tracking across locations
- **Humidity** level monitoring
- **Air Quality Index** (AQI) assessment
- **Real-time data streaming** every 15 seconds

</td>
<td width="50%">

### 🔗 **Decentralized Architecture**
- **Distributed nodes** across multiple locations
- **RESTful API** for data aggregation
- **Scalable backend** with FastAPI
- **Docker-ready** deployment

### ⛓️ **Blockchain Integration**
- **Smart contracts** for data verification
- **Immutable data logging** on Polygon
- **Hash-based integrity** checking
- **Decentralized trust** mechanisms

</td>
</tr>
</table>

---

## 🏗️ **Architecture Overview**

```mermaid
graph TB
    subgraph "🌍 GaiaNet Network"
        N1[📡 Node: New York]
        N2[📡 Node: London]
        N3[📡 Node: Tokyo]
        N4[📡 Node: Sydney]
        N5[📡 Node: São Paulo]
    end
    
    subgraph "☁️ Backend Services"
        API[🚀 FastAPI Server]
        DB[(💾 Data Storage)]
    end
    
    subgraph "🎨 Frontend"
        GL[🌐 3D Globe]
        UI[📱 React UI]
    end
    
    subgraph "⛓️ Blockchain"
        SC[📜 Smart Contract]
        BC[🔗 Polygon Network]
    end
    
    N1 --> API
    N2 --> API
    N3 --> API
    N4 --> API
    N5 --> API
    
    API --> DB
    API --> GL
    API --> SC
    
    GL --> UI
    SC --> BC
```

---

## 🛠️ **Tech Stack**

<div align="center">

| **Layer** | **Technology** | **Purpose** |
|-----------|----------------|-------------|
| 🌐 **Frontend** | React 18 + Vite | Modern UI framework |
| 🌍 **Visualization** | globe.gl + Three.js | 3D globe rendering |
| 🚀 **Backend** | FastAPI + Python | High-performance API |
| 📡 **Nodes** | Python + Requests | IoT data collection |
| ⛓️ **Blockchain** | Solidity + Polygon | Smart contracts |
| 🐳 **Deployment** | Docker + Docker Compose | Container orchestration |

</div>

---

## 🚀 **Quick Start**

### **Prerequisites**
```bash
# Required software
✅ Node.js 18+
✅ Python 3.8+
✅ Docker & Docker Compose
```

### **1️⃣ Clone & Setup**
```bash
git clone https://github.com/yourusername/gaianet.git
cd gaianet
```

### **2️⃣ Environment Configuration**
```bash
# Copy environment templates
cp .env.example .env
cp frontend/.env.example frontend/.env
cp nodes/.env.example nodes/.env

# Add your API keys to .env files
# - OPENWEATHER_API_KEY (required)
# - AIRVISUAL_API_KEY (optional)
```

### **3️⃣ Launch the Network**
```bash
# Start all services
docker-compose up --build

# Or run individually:
# Backend: cd backend && python main.py
# Frontend: cd frontend && npm run dev
# Nodes: cd nodes && python node.py
```

### **4️⃣ Access the Application**
- 🌐 **Frontend**: http://localhost:3000
- 🚀 **API Docs**: http://localhost:8000/docs
- 📊 **Health Check**: http://localhost:8000/health

---

## 📊 **API Endpoints**

<div align="center">

| **Endpoint** | **Method** | **Description** |
|--------------|------------|-----------------|
| `/health` | `GET` | System health status |
| `/get_data` | `GET` | Latest environmental readings |
| `/data` | `POST` | Submit node data |

</div>

**Example Response:**
```json
{
  "nodes": [
    {
      "node_id": "node_newyork",
      "location": "New York",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "latest_reading": {
        "temperature": 24.1,
        "humidity": 68,
        "air_quality": 75,
        "timestamp": "2024-01-15T10:30:00Z"
      }
    }
  ]
}
```

---

## 🌍 **Node Deployment**

### **Local Development**
```bash
cd nodes
python node.py
```

### **Docker Deployment**
```bash
docker build -t gaianet-node .
docker run -d --env-file .env gaianet-node
```

### **NodeOps Platform**
```yaml
# Deploy to NodeOps
version: '3.8'
services:
  gaianet-node:
    build: ./nodes
    environment:
      - NODE_ID=node_custom
      - LOCATION="Your City"
      - LATITUDE=40.7128
      - LONGITUDE=-74.0060
```

---

## ⛓️ **Blockchain Integration**

### **Smart Contract Deployment**
```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network polygon-mumbai
```

### **Data Verification**
- Each reading generates a **SHA-256 hash**
- Hash stored on **Polygon testnet**
- **Immutable audit trail** for all data
- **Decentralized verification** system

---

## 🎯 **Demo Script for Judges**

### **1. Show the 3D Globe**
- Navigate to http://localhost:3000
- Demonstrate **real-time node visualization**
- Click nodes to show **detailed environmental data**
- Highlight **air quality color coding**

### **2. API Demonstration**
- Visit http://localhost:8000/docs
- Show **interactive API documentation**
- Demonstrate **live data endpoints**
- Explain **real-time data flow**

### **3. Node Architecture**
- Show **multiple node instances**
- Demonstrate **decentralized data collection**
- Explain **scalability benefits**
- Highlight **IoT integration**

### **4. Blockchain Features**
- Show **smart contract deployment**
- Demonstrate **data hash verification**
- Explain **decentralized trust**
- Highlight **immutable logging**

---

## 🔮 **Future Roadmap**

<div align="center">

| **Phase** | **Features** | **Timeline** |
|-----------|--------------|--------------|
| 🚀 **MVP** | Core functionality | ✅ Complete |
| 📈 **Scale** | 100+ nodes worldwide | Q2 2024 |
| 🤖 **AI** | Predictive analytics | Q3 2024 |
| 🌐 **Web3** | Full decentralization | Q4 2024 |

</div>

---

## 🤝 **Contributing**

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

---

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 **Acknowledgments**

- **globe.gl** for the amazing 3D visualization library
- **FastAPI** for the high-performance backend framework
- **Three.js** for WebGL rendering capabilities
- **NodeOps** for the hackathon platform and inspiration

---

<div align="center">

### 🌟 **Built with ❤️ for the NodeOps Proof of Build Hackathon**

**GaiaNet** - *Connecting the world through environmental data*

[![GitHub Stars](https://img.shields.io/github/stars/yourusername/gaianet?style=social)](https://github.com/yourusername/gaianet)
[![Twitter Follow](https://img.shields.io/twitter/follow/gaianet?style=social)](https://twitter.com/gaianet)

</div>