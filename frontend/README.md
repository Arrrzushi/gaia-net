# GaiaNet Frontend

Interactive 3D globe visualization for GaiaNet environmental data network.

## 🌟 Features

- **3D Globe**: Beautiful WebGL globe using globe.gl (based on World Population example)
- **Real-time Updates**: Data refreshes every 10 seconds from backend
- **Interactive**: Click nodes to see detailed environmental data
- **Responsive**: Works on desktop and mobile devices
- **Visual Effects**: Glowing markers, pulsing animations, smooth transitions

## 🚀 Quick Start

### Development Mode

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit `http://localhost:3000`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Docker Deployment

```bash
# Build image
docker build -t gaianet-frontend .

# Run container
docker run -d -p 80:80 gaianet-frontend
```

## 🔧 Configuration

Create a `.env` file:

```env
VITE_BACKEND_URL=http://localhost:8000
```

For production, set the backend URL to your deployed API.

## 📦 Dependencies

- **React 18**: UI framework
- **globe.gl**: 3D globe visualization (by vasturiano)
- **Three.js**: 3D graphics library
- **Vite**: Build tool and dev server

## 🎨 Components

### Globe
Main 3D globe component with environmental data visualization
- Interactive markers (color-coded by air quality)
- Pulsing ring animations
- Hover tooltips
- Click for detailed info

### Header
Top navigation bar
- GaiaNet branding
- Active node count
- Last update indicator

### InfoPanel
Detailed information popup
- Temperature, humidity, air quality
- Location coordinates
- Historical reading count
- AQI health alerts

### NodeStats
Bottom statistics panel
- Average temperature
- Average humidity
- Average air quality
- Hottest and coldest locations

## 🌐 Globe.gl Integration

This project uses the [World Population example](https://github.com/vasturiano/globe.gl/tree/master/example/world-population) as a template.

Key adaptations:
- Replaced population data with environmental readings
- Color-coded markers by air quality
- Custom tooltips with sensor data
- Pulsing ring effects for active nodes

## 📱 Responsive Design

- Desktop: Full-featured experience
- Tablet: Optimized layout
- Mobile: Touch-friendly interface

## 🎨 Customization

### Colors
Edit `src/App.jsx` `getNodeColor()` function to change marker colors

### Globe Textures
Globe uses default earth textures from Three.js CDN. To use custom textures, update `Globe.jsx`:

```javascript
.globeImageUrl('path/to/custom-earth.jpg')
.bumpImageUrl('path/to/custom-topology.png')
```

### Update Interval
Change `UPDATE_INTERVAL` in `App.jsx` (default: 10000ms)

## 🚀 Deployment Options

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Docker
Use the provided Dockerfile for containerized deployment

## 🐛 Troubleshooting

**Globe not rendering?**
- Check WebGL support in browser
- Ensure backend is running and accessible
- Check browser console for errors

**No data showing?**
- Verify backend URL in `.env`
- Check network requests in browser DevTools
- Ensure backend is running and has active nodes

**Performance issues?**
- Reduce number of concurrent nodes
- Disable auto-rotation: edit `Globe.jsx`
- Lower texture quality

## 📄 License

MIT License

