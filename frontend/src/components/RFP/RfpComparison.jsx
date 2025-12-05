import React, { useEffect, useState } from 'react';
import rfpService from '../../services/rfpService';

export default function RfpComparison({ rfpId }) {
  const [comp, setComp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComp();
  }, [rfpId]);

  async function fetchComp() {
    setLoading(true);
    try {
      const data = await rfpService.compareRfp(rfpId);
      setComp(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading comparison...</div>;
  if (!comp) return <div className="text-slate-600">No proposals yet.</div>;

  const { scores = {}, recommendedVendor, explanation } = comp;

  return (
    <div className="mt-3">
      <div className="overflow-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left">
              <th className="py-2">Vendor</th>
              <th className="py-2">Price</th>
              <th className="py-2">Price Score</th>
              <th className="py-2">Terms</th>
              <th className="py-2">Delivery</th>
              <th className="py-2">Completeness</th>
              <th className="py-2">Final</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(scores).map(([vendorId, s]) => (
              <tr key={vendorId} className={vendorId === recommendedVendor ? 'bg-slate-50' : ''}>
                <td className="py-2">{s.vendorName || vendorId}</td>
                <td className="py-2">{s.totalPrice ? formatCurrency(s.totalPrice) : '-'}</td>
                <td className="py-2">{(s.priceScore ?? '-').toString().slice(0,6)}</td>
                <td className="py-2">{(s.termsScore ?? '-').toString().slice(0,6)}</td>
                <td className="py-2">{(s.deliveryScore ?? '-').toString().slice(0,6)}</td>
                <td className="py-2">{(s.completenessScore ?? '-').toString().slice(0,6)}</td>
                <td className="py-2 font-semibold">{(s.finalScore ?? '-').toString().slice(0,6)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-3 border rounded bg-slate-50">
        <h4 className="font-semibold">AI Recommendation</h4>
        <div className="mt-2 text-sm whitespace-pre-wrap">{explanation || 'No recommendation available'}</div>
      </div>
    </div>
  );
}

function formatCurrency(v) {
  if (!v && v !== 0) return '-';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD' }).format(v);
}
