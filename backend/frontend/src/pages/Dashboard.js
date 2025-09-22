import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Dashboard() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const r = await API.get('/applications');  // Relative path only
        setApps(r.data);
      } catch (error) {
        alert('Failed to load applications');
      }
    })();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <h4>Your Applications</h4>
      {apps.map((a) => (
        <div key={a.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
          <div><b>{a.title}</b></div>
          <div>Status: {a.status}</div>
        </div>
      ))}
    </div>
  );
}
