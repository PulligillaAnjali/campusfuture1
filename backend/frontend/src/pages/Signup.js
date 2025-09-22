import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [form, setForm] = useState({name:'',email:'',password:'',role:'student',department:''});
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault();
    await API.post('/auth/signup', form);
    alert('Signed up. Please login.');
    nav('/login');
  };
  return (
    <div style={{padding:20}}>
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /><br/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><br/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /><br/>
        <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="student">Student</option>
          <option value="placement">Placement Cell</option>
          <option value="recruiter">Recruiter</option>
          <option value="mentor">Mentor</option>
        </select><br/>
        <input placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} /><br/>
        <button type="submit">Sign up</button>
      </form>
    </div>
  );
}