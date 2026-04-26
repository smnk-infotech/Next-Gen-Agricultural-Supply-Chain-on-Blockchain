import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import RoleSelect from './pages/RoleSelect';
import FarmerDashboard from './pages/FarmerDashboard';
import DistributorDashboard from './pages/DistributorDashboard';
import RetailerDashboard from './pages/RetailerDashboard';
import ConsumerView from './pages/ConsumerView';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import QRScanner from './components/QRScanner';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roles" element={<RoleSelect />} />
            <Route path="/farmer" element={<FarmerDashboard />} />
            <Route path="/distributor" element={<DistributorDashboard />} />
            <Route path="/retailer" element={<RetailerDashboard />} />
            <Route path="/consumer" element={<ConsumerView />} />
            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/scan" element={<QRScanner />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
