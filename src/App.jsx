import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import MineMap from './MineMap';
import AIPredictions from './AIPredictions';
import Alerts from './Alerts';
import Sensors from './Sensors';

function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/map" element={<MineMap />} />
        <Route path="/predictions" element={<AIPredictions />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/sensors" element={<Sensors />} />
        <Route path="/analytics" element={<AIPredictions />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App
