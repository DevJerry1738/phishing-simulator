import React from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Welcome back, Admin!</p>
      </header>

      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Create Campaign</h3>
          <p>Launch a new phishing test.</p>
          <button onClick={() => navigate('/admin/campaigns/createCampaign')}>Create</button>
        </div>

        <div className="dashboard-card">
          <h3>View Campaigns</h3>
          <p>Track ongoing or completed simulations.</p>
          <button onClick={() => navigate('/admin/viewCampaigns')}>View</button>
        </div>

        <div className="dashboard-card">
          <h3>Manage Users</h3>
          <p>Upload or edit the user list.</p>
          <button onClick={() => navigate('/admin/users')}>Manage</button>
        </div>

        <div className="dashboard-card">
          <h3>Reports</h3>
          <p>Analyze user behavior and awareness metrics.</p>
          <button onClick={() => navigate('/admin/results')}>Reports</button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
