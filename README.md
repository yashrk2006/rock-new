# ROCKFALL.AI

"An advanced AI-powered mining safety platform that integrates real-time sensor data, predictive analytics, and instant alerts to prevent rockfall hazards and ensure worker safety."

## Tech Stack
- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Node.js + Express
- **Database**: SQLite
- **Real-Time**: Socket.io
- **Features**: 
  - Real-time Sensor Monitoring (LiDAR, Seismic, etc.)
  - Predictive AI Analytics (Risk Scoring)
  - Instant Alert System
  - Role-based Authentication (with Auto-Registration)
  - 3D-style Mine Map Visualization

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    cd server
    npm install
    cd ..
    ```

2.  **Run Application** (Runs both Client & Server)
    ```bash
    npm run dev
    # In a separate terminal for server if needed, or use concurrently script
    cd server && npm start
    ```
    *Note: The project is set up to run frontend on port 5173 and backend on port 3001.*
