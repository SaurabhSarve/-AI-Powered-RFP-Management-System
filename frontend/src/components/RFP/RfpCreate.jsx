import React, { useState } from 'react';
import rfpService from '../../services/rfpService';

export default function RfpCreate({ onDone }) {
  const [nlText, setNlText] = useState(`I need to procure laptops and monitors for our new office. Budget is $50,000 total. Need delivery within 30 days. We need 20 laptops with 16GB RAM and 15 monitors 27-inch. Payment terms net 30. 1 year warranty.`);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');

  async function handleCreate() {
    try {
      setLoading(true);
      setError('');
      const resp = await rfpService.createRfp(nlText);
      setPreview(resp.rfp);
      setNlText('');
    } catch (e) {
      console.error(e);
      setError(e?.response?.data?.error || e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-semibold">Create RFP (Natural language)</h3>
      <textarea className="mt-2 w-full border rounded p-2" rows={6} value={nlText} onChange={e => setNlText(e.target.value)} />
      <div className="flex gap-2 mt-2">
        <button disabled={loading} onClick={handleCreate} className="bg-indigo-600 disabled:opacity-60 text-white px-3 py-1 rounded">Create</button>
        <button onClick={() => { setNlText(''); setPreview(null); }} className="px-3 py-1 border rounded">Clear</button>
        <button onClick={() => onDone && onDone()} className="px-3 py-1 border rounded">Close</button>
      </div>

      {loading && <div className="mt-2 text-sm text-slate-500">Creating and parsing RFP...</div>}
      {error && <div className="mt-2 text-sm text-red-600">{error}</div>}

      {preview && (
        <div className="mt-4 border p-3 rounded bg-slate-50">
          <h4 className="font-semibold">Parsed RFP</h4>
          <pre className="text-sm mt-2 whitespace-pre-wrap">{JSON.stringify(preview, null, 2)}</pre>
          <div className="mt-2">
            <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => onDone && onDone()}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
