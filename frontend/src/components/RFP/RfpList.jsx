import React, { useEffect, useState } from 'react';
import rfpService from '../../services/rfpService';
import { Link } from 'react-router-dom';

export default function RfpList({ compact = false }) {
  const [rfps, setRfps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRfps();
  }, []);

  async function fetchRfps() {
    setLoading(true);
    try {
      const data = await rfpService.listRfps();
      setRfps(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading RFPs...</div>;
  if (!rfps.length) return <div className="text-slate-600">No RFPs yet.</div>;

  return (
    <ul className="space-y-3">
      {rfps.map(r => (
        <li key={r._id} className="bg-white p-3 rounded shadow-sm flex justify-between items-center">
          <div>
            <Link to={`/rfps/${r._id}`} className="text-indigo-600 font-semibold">{r.title || 'Untitled RFP'}</Link>
            <div className="text-sm text-slate-600">Budget: {formatCurrency(r.budget)} • Delivery: {r.deliveryDays ?? 'N/A'} days</div>
          </div>
          <div className="text-sm text-slate-500">{new Date(r.createdAt).toLocaleDateString()}</div>
        </li>
      ))}
    </ul>
  );
}

function formatCurrency(v) {
  if (!v && v !== 0) return '-';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD' }).format(v);
}
