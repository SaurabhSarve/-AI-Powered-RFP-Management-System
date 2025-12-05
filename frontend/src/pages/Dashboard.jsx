import React from 'react';
import { Link } from 'react-router-dom';
import RfpList from '../components/RFP/RfpList';

export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Open RFPs</h2>
            <Link to="/rfps" className="text-indigo-600">View all</Link>
          </div>
          <RfpList compact />
        </div>
      </div>

      <div>
        <div className="bg-white p-4 rounded shadow space-y-3">
          <h3 className="text-md font-semibold">Quick Actions</h3>
          <Link to="/rfps" className="block bg-indigo-600 text-white py-2 px-3 rounded text-center">Create RFP</Link>
          <Link to="/vendors" className="block border border-indigo-600 text-indigo-600 py-2 px-3 rounded text-center">Manage Vendors</Link>
        </div>
        <div className="bg-white p-4 rounded shadow mt-4">
          <h3 className="text-md font-semibold">Notes</h3>
          <p className="text-sm text-slate-600 mt-2">This demo connects to a backend at <code>http://localhost:4000/api</code>. Use the seed script to populate vendors.</p>
        </div>
      </div>
    </div>
  );
}
