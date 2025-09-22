import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
function Nav(){
  const navigate = useNavigate();
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('role'); navigate('/login'); }
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <Link to="/jobs" style={{ marginRight: 10 }}>Jobs</Link>
      <Link to="/profile" style={{ marginRight: 10 }}>Profile</Link>
      <Link to="/dashboard" style={{ marginRight: 10 }}>Dashboard</Link>
      <Link to="/post" style={{ marginRight: 10 }}>Post Job</Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
export default Nav;