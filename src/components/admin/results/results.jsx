import React, { useEffect, useState } from 'react';
import axios from '../../../api/axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './results.css';
import { FaEdit, FaTrash, FaFileExport, FaEye } from 'react-icons/fa';

const Results = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // 🆕 states for recipients modal
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showRecipientsModal, setShowRecipientsModal] = useState(false);

  const fetchCampaigns = async () => {
    try {
      const res = await axios.get('/api/campaigns');
      setCampaigns(res.data);
    } catch (err) {
      toast.error('Failed to load campaigns');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this campaign?');
    if (!confirm) return;

    try {
      await axios.delete(`/api/campaigns/${id}`);
      setCampaigns((prev) => prev.filter((c) => c._id !== id));
      toast.success('Campaign deleted successfully');
    } catch (err) {
      toast.error('Failed to delete campaign');
    }
  };

  const handleEdit = (campaign) => {
    setEditingCampaign(campaign);
    setShowModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `/api/campaigns/${editingCampaign._id}`,
        editingCampaign
      );
      setCampaigns((prev) =>
        prev.map((c) => (c._id === editingCampaign._id ? editingCampaign : c))
      );
      toast.success('Campaign updated');
      setShowModal(false);
    } catch (err) {
      toast.error('Failed to update campaign');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingCampaign((prev) => ({ ...prev, [name]: value }));
  };

  const exportCampaignDataToCSV = (campaign) => {
    const headers = ['Email', 'Clicked'];
    const rows = campaign.recipients.map((r) => [r.email, r.clicked ? 'Yes' : 'No']);
    const csvContent = [headers, ...rows].map((e) => e.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${campaign.name}_recipients.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.info(`Exported ${campaign.name}`);
  };

  const filteredCampaigns = campaigns.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || (c.status || 'Active') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="results-container">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <h2>Campaign Results</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredCampaigns.length === 0 ? (
        <p>No campaigns found.</p>
      ) : (
        <table className="results-table">
          <thead>
            <tr>
              <th>Campaign Name</th>
              <th>Template</th>
              <th>Target Group</th>
              <th>Date Created</th>
              <th>Clicks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCampaigns.map((c) => {
              const total = c.recipients?.length || 0;
              const clicked = c.recipients?.filter((r) => r.clicked).length || 0;
              const clickRate = total > 0 ? ((clicked / total) * 100).toFixed(1) : '0.0';

              return (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.template}</td>
                  <td>{c.targetGroup}</td>
                  <td>{new Date(c.createdAt).toLocaleString()}</td>
                  <td>
                    <strong>
                      {clicked} / {total}
                    </strong>{' '}
                    <span style={{ fontSize: '0.9rem' }}>({clickRate}%)</span>
                  </td>
                  <td className="actions">
                    <span
                      title="Edit"
                      style={{ cursor: 'pointer', marginRight: '10px' }}
                      onClick={() => handleEdit(c)}
                    >
                      <FaEdit />
                    </span>
                    <span
                      title="Delete"
                      style={{ cursor: 'pointer', marginRight: '10px', color: 'red' }}
                      onClick={() => handleDelete(c._id)}
                    >
                      <FaTrash />
                    </span>
                    <span
                      title="Export CSV"
                      style={{ cursor: 'pointer', marginRight: '10px', color: 'green' }}
                      onClick={() => exportCampaignDataToCSV(c)}
                    >
                      <FaFileExport />
                    </span>
                    <span
                      title="View Recipients"
                      style={{ cursor: 'pointer', color: 'blue' }}
                      onClick={() => {
                        setSelectedCampaign(c);
                        setShowRecipientsModal(true);
                      }}
                    >
                      <FaEye />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {/* Modal for editing campaign */}
      {showModal && editingCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h3>Edit Campaign</h3>
            <form onSubmit={handleEditSubmit}>
              <label>Campaign Name:</label>
              <input
                type="text"
                name="name"
                value={editingCampaign.name}
                onChange={handleChange}
              />

              <label>Template:</label>
              <select
                name="template"
                value={editingCampaign.template}
                onChange={handleChange}
              >
                <option value="">-- Select Template --</option>
                <option value="Office365">Fake Office 365 Login</option>
                <option value="HR_Payslip">HR Payslip Email</option>
                <option value="CovidNotice">COVID-19 Update Alert</option>
              </select>

              <label>Target Group:</label>
              <input
                type="text"
                name="targetGroup"
                value={editingCampaign.targetGroup}
                onChange={handleChange}
              />

              <div className="modal-buttons">
                <button type="submit">💾 Save</button>
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🆕 Modal for viewing recipients */}
      {showRecipientsModal && selectedCampaign && (
        <div className="modal">
          <div className="modal-content">
            <h3>{selectedCampaign.name} – Recipients</h3>
            <ul style={{ maxHeight: '300px', overflowY: 'auto', textAlign: 'left' }}>
              {selectedCampaign.recipients?.map((r, idx) => (
                <li
                  key={idx}
                  style={{
                    color: r.clicked ? 'green' : r.sent ? 'gray' : 'red',
                    marginBottom: '5px',
                  }}
                >
                  {r.email} —{' '}
                  {r.sent
                    ? r.clicked
                      ? '✅ Clicked'
                      : '📨 Sent'
                    : '❌ Not Sent'}
                </li>
              ))}
            </ul>
            <div className="modal-buttons">
              <button onClick={() => setShowRecipientsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
