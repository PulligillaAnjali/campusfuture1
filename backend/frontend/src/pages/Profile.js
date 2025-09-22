import React, { useState, useEffect } from 'react';
import API from '../api';

export default function Profile() {
  const [profile, setProfile] = useState({ fullname: '', department: '', cgpa: '', skills: '', resumeLink: '' });

  useEffect(() => {
    (async () => {
      try {
        const r = await API.get('/student/me');
        if (r.data) setProfile(r.data);
      } catch (error) {
        alert('Failed to load profile');
      }
    })();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      await API.post('/student/profile', profile);
      alert('Saved');
    } catch (error) {
      alert('Failed to save profile');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Profile</h2>
      <form onSubmit={save}>
        <input placeholder="Full name" value={profile.fullname} onChange={e => setProfile({ ...profile, fullname: e.target.value })} /><br />
        <input placeholder="Department" value={profile.department} onChange={e => setProfile({ ...profile, department: e.target.value })} /><br />
        <input placeholder="CGPA" value={profile.cgpa} onChange={e => setProfile({ ...profile, cgpa: e.target.value })} /><br />
        <input placeholder="Skills (comma separated)" value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} /><br />
        <input placeholder="Resume link" value={profile.resumeLink} onChange={e => setProfile({ ...profile, resumeLink: e.target.value })} /><br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
