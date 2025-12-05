import React, { useEffect, useState } from 'react';
import vendorService from '../../services/vendorService';
import VendorForm from './VendorForm';

export default function VendorList() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchVendors(); }, []);

  async function fetchVendors() {
    setLoading(true);
    try {
      const list = await vendorService.listVendors();
      setVendors(list);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-slate-600">Manage your vendor master data</div>
        <button className="bg-indigo-600 text-white px-3 py-1 rounded" onClick={() => setShowForm(s => !s)}>
          {showForm ? 'Hide' : 'Add Vendor'}
        </button>
      </div>

      {showForm && <VendorForm onSaved={() => { setShowForm(false); fetchVendors(); }} />}

      <div>
        {loading ? <div>Loading...</div> : (
          <ul className="space-y-2">
            {vendors.map(v => (
              <li key={v._id} className="p-3 bg-white rounded shadow-sm flex justify-between items-center">
                <div>
                  <div className="font-medium">{v.name}</div>
                  <div className="text-xs text-slate-500">{v.email} • {v.contactPerson || ''}</div>
                </div>
                <div className="text-sm text-slate-500">{v.phone || ''}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
