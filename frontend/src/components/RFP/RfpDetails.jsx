import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import rfpService from '../../services/rfpService';
import vendorService from '../../services/vendorService';
import RfpComparison from './RfpComparison';

export default function RfpDetails() {
  const { id } = useParams();
  const [rfp, setRfp] = useState(null);
  const [vendors, setVendors] = useState([]);
  const [selected, setSelected] = useState([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch();
    fetchVendors();
  }, [id]);

  async function fetch() {
    try {
      const data = await rfpService.getRfp(id);
      setRfp(data);
    } catch (e) { console.error(e); }
  }

  async function fetchVendors() {
    try {
      const list = await vendorService.listVendors();
      setVendors(list);
    } catch (e) { console.error(e); }
  }

  function toggle(vId) {
    setSelected(s => s.includes(vId) ? s.filter(x => x !== vId) : [...s, vId]);
  }

  async function handleSend() {
    setSending(true);
    try {
      await rfpService.sendRfp(id, selected);
      alert('RFP sent (check backend logs / SMTP).');
    } catch (e) {
      console.error(e);
      alert('Failed to send RFP');
    } finally {
      setSending(false);
    }
  }

  if (!rfp) return <div>Loading RFP...</div>;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold">{rfp.title || 'RFP'}</h2>
          <p className="text-sm text-slate-600 mt-2">{rfp.description}</p>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="p-3 border rounded">
              <div className="text-xs text-slate-500">Budget</div>
              <div className="font-semibold">{formatCurrency(rfp.budget)}</div>
            </div>
            <div className="p-3 border rounded">
              <div className="text-xs text-slate-500">Delivery (days)</div>
              <div className="font-semibold">{rfp.deliveryDays}</div>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold">Items</h4>
            <ul className="mt-2">
              {(rfp.items || []).map((it, idx) => (
                <li key={idx} className="text-sm text-slate-700">
                  {it.quantity} × {it.name} {it.specs ? `(${JSON.stringify(it.specs)})` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow mt-4">
          <h3 className="font-semibold">Proposals & Comparison</h3>
          <RfpComparison rfpId={id} />
        </div>
      </div>

      <aside>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-semibold">Send RFP</h4>
          <div className="text-sm text-slate-600 mt-2">Select vendors to send this RFP to</div>
          <div className="mt-3 space-y-2 max-h-60 overflow-auto">
            {vendors.map(v => (
              <label key={v._id} className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div className="font-medium">{v.name}</div>
                  <div className="text-xs text-slate-500">{v.email}</div>
                </div>
                <input type="checkbox" checked={selected.includes(v._id)} onChange={() => toggle(v._id)} />
              </label>
            ))}
          </div>
          <div className="mt-3">
            <button disabled={!selected.length || sending} onClick={handleSend} className="bg-indigo-600 disabled:opacity-60 text-white px-3 py-1 rounded">
              {sending ? 'Sending...' : `Send to ${selected.length} vendor(s)`}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function formatCurrency(v) {
  if (!v && v !== 0) return '-';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD' }).format(v);
}
