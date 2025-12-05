import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function EmailLog() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch();
  }, []);

  async function fetch() {
    try {
      const { data } = await api.get('/email/logs');
      setLogs(data || []);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h4 className="font-semibold">Inbound Email Logs</h4>
      <div className="mt-2 space-y-2 max-h-64 overflow-auto">
        {logs.length === 0 ? <div className="text-slate-500">No email logs</div> : logs.map(l => (
          <div key={l.id} className="p-2 border rounded">
            <div className="text-sm font-medium">{l.subject}</div>
            <div className="text-xs text-slate-600">{l.from} • {new Date(l.receivedAt).toLocaleString()}</div>
            <pre className="text-xs mt-2 whitespace-pre-wrap">{l.body}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
