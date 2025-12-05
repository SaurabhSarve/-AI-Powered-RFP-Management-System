import React, { useState } from 'react';
import vendorService from '../../services/vendorService';

export default function VendorForm({ onSaved }) {
  const [form, setForm] = useState({ name: '', email: '', contactPerson: '', phone: '' });
  const [loading, setLoading] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await vendorService.createVendor(form);
      setForm({ name: '', email: '', contactPerson: '', phone: '' });
      onSaved && onSaved();
    } catch (err) {
      alert('Failed to save vendor');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="bg-white p-3 rounded shadow mb-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <input placeholder="Vendor name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="border p-2 rounded" required/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="border p-2 rounded" required/>
        <input placeholder="Contact person" value={form.contactPerson} onChange={e => setForm({...form, contactPerson: e.target.value})} className="border p-2 rounded"/>
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="border p-2 rounded"/>
      </div>
      <div className="mt-3">
        <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-3 py-1 rounded">Save</button>
      </div>
    </form>
  );
}
