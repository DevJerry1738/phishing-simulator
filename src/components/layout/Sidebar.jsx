import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';
import { FaBars, FaTimes } from 'react-icons/fa';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const role = localStorage.getItem('userRole');
  const name = localStorage.getItem('userName');
  const email = localStorage.getItem('userEmail');
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="mobile-header">
        <h3 className="logo">PhishGuard NG</h3>
        <button className="menu-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className="user-info">
        <h3>{name}</h3>
        <p>{email}</p>
        <span className="role">{role}</span>
      </div>

      <nav className="nav-links">
        <ul>
          {role === 'Admin' && (
            <>
              <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
              <li><NavLink to="/admin/campaigns/createCampaign">Create Campaign</NavLink></li>
              <li><NavLink to="/admin/viewCampaigns">View Campaigns</NavLink></li>
              <li><NavLink to="/admin/users">Manage Users</NavLink></li>
              <li><NavLink to="/admin/results">Results</NavLink></li>
            </>
          )}

          {role === 'Analyst' && (
            <li><NavLink to="/admin/results">Results</NavLink></li>
          )}

          {role === 'Viewer' && (
            <li><NavLink to="/admin/viewCampaigns">View Campaigns</NavLink></li>
          )}
        </ul>
      </nav>

      <button onClick={logout} className="logout-btn">Logout</button>
    </div>
  );
};

export default Sidebar;
