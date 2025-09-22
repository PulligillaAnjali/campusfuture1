import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Jobs(){
  const [jobs, setJobs] = useState([]);
  async function load(){ const r = await API.get('/jobs'); setJobs(r.data); }
  useEffect(()=>{ load(); },[]);
  const apply = async (jobId) => { await API.post('/app/apply',{jobId}); alert('Applied'); };
  return (
    <div style={{padding:20}}>
      <h2>Jobs / Internships</h2>
      {jobs.map(j=>(
        <div key={j.id} style={{border:'1px solid #ccc',padding:12, marginBottom:8}}>
          <h4>{j.title} <small>Match: {j.matchScore ?? '—'}%</small></h4>
          <p>{j.description}</p>
          <p><b>Skills:</b> {j.skills_required}</p>
          <button onClick={()=>apply(j.id)}>One-click apply</button>
        </div>
      ))}
    </div>
  );
}