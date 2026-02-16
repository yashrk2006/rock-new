import React from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import MineMap from './MineMap';
import AIPredictions from './AIPredictions';
import Alerts from './Alerts';
import Sensors from './Sensors';
import Login from './Login';
import AntiGravity from './AntiGravity';
import ProtectedRoute from './components/ProtectedRoute';
import NavigationControls from './components/NavigationControls';

function App() {
  const location = useLocation();
  return (
    <>
      <NavigationControls />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/map" element={<MineMap />} />
            <Route path="/predictions" element={<AIPredictions />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/sensors" element={<Sensors />} />
            <Route path="/analytics" element={<AIPredictions />} />
            <Route path="/antigravity" element={<AntiGravity />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
