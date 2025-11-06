import React, { useEffect, useState } from 'react';
import axios from '../../../api/axios';
import './viewCampaigns.css';

const ViewCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    axios.get('/api/campaigns')
      .then(res => setCampaigns(res.data))
      .catch(err => console.error('Error:', err));
  }, []);

  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Completed' : 'Active';
    try {
      await axios.put(`/api/campaigns/${id}/status`, {
        status: newStatus
      });
      setCampaigns(prev =>
        prev.map(c => (c._id === id ? { ...c, status: newStatus } : c))
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || (c.status || 'Active') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="view-campaigns-container">
      <h2>All Campaigns</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date Created</th>
            <th>Name</th>
            <th>Template</th>
            <th>Target Group</th>
            <th># Recipients</th>
            <th>Status</th>
            <th>Change Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredCampaigns.map(c => (
            <tr key={c._id}>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
              <td>{c.name}</td>
              <td>{c.template}</td>
              <td>{c.targetGroup}</td>
              <td>{c.recipients.length}</td>
              <td>
                <span className={`status-tag ${c.status === 'Completed' ? 'completed' : 'active'}`}>
                  {c.status || 'Active'}
                </span>
              </td>
              <td>
                <button onClick={() => handleStatusChange(c._id, c.status || 'Active')}>
                  Mark as {c.status === 'Active' ? 'Completed' : 'Active'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewCampaigns;
