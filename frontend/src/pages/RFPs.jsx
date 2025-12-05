import React, { useState } from 'react';
import RfpList from '../components/RFP/RfpList';
import RfpCreate from '../components/RFP/RfpCreate';

export default function RFPs() {
  const [creating, setCreating] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Requests for Proposal</h2>
        <div>
          <button onClick={() => setCreating(c => !c)} className="bg-indigo-600 text-white px-3 py-1 rounded">
            {creating ? 'Hide' : 'Create RFP'}
          </button>
        </div>
      </div>

      {creating && <RfpCreate onDone={() => setCreating(false)} />}

      <div className="mt-4">
        <RfpList />
      </div>
    </div>
  );
}
