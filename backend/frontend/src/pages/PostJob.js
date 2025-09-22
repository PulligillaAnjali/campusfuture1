import React, { useState } from 'react';
import API from '../api';

export default function PostJob() {
  const [form, setForm] = useState({ title: '', description: '', skills_required: '', department: '', stipend: '' });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/jobs', form);
      alert('Posted');
      setForm({ title: '', description: '', skills_required: '', department: '', stipend: '' });
    } catch (error) {
      alert('Failed to post job');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Post Job (Placement/Recruiter)</h2>
      <form onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /><br />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /><br />
        <input placeholder="Skills (comma separated)" value={form.skills_required} onChange={e => setForm({ ...form, skills_required: e.target.value })} /><br />
        <input placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} /><br />
        <input placeholder="Stipend" value={form.stipend} onChange={e => setForm({ ...form, stipend: e.target.value })} /><br />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
