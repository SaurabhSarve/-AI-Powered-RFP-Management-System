import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import RFPs from './pages/RFPs';
import Vendors from './pages/Vendors';
import RfpDetails from './components/RFP/RfpDetails';
import Header from './components/Header';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rfps" element={<RFPs />} />
          <Route path="/rfps/:id" element={<RfpDetails />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="*" element={<NoMatch />} />
        </Routes>
      </div>
    </div>
  );
}

function NoMatch() {
  return (
    <div className="text-center py-10">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p className="mt-4">
        Go to <Link to="/" className="text-indigo-600">Dashboard</Link>
      </p>
    </div>
  );
}
