import React, { useEffect, useState } from 'react';
import axios from '../../../api/axios';
import './users.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUserCheck, FaUserTimes, FaTrash } from 'react-icons/fa';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Viewer', password: '' });


  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users');
      setUsers(res.data);
    } catch (err) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/users', {
        ...newUser,
        status: 'Active',
      });
      setUsers((prev) => [...prev, res.data]);
      toast.success('User added successfully');
      setNewUser({ name: '', email: '', role: 'Viewer', password: '' });
    } catch {
      toast.error('Failed to add user');
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await axios.put(`/api/users/${id}`, { role: newRole });
      setUsers(prev => prev.map(u => u._id === id ? { ...u, role: newRole } : u));
      toast.success('Role updated');
    } catch {
      toast.error('Failed to update role');
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await axios.patch(`/api/users/${id}/status`, {
        status: currentStatus === 'Active' ? 'Inactive' : 'Active'
      });
      setUsers(prev => prev.map(u => u._id === id ? { ...u, status: currentStatus === 'Active' ? 'Inactive' : 'Active' } : u));
      toast.success('User status updated');
    } catch {
      toast.error('Status update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="manage-users-container">
      <ToastContainer />
      <h2>Manage Users</h2>

      {/* Add User Form */}
      <form className="add-user-form" onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={newUser.password}
          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
        />
        <select
          value={newUser.role}
          onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
        >
          <option value="Viewer">Viewer</option>
          <option value="Analyst">Analyst</option>
          <option value="Admin">Admin</option>
        </select>
        <button type="submit">➕ Add User</button>
      </form>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search users by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Users Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="6">Loading...</td></tr>
          ) : filtered.length === 0 ? (
            <tr><td colSpan="6">No users found</td></tr>
          ) : (
            filtered.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                  >
                    <option value="Viewer">Viewer</option>
                    <option value="Analyst">Analyst</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>
                <td>{user.status}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className='actions'>
                  <span
                    title={user.status === 'Active' ? 'Deactivate' : 'Activate'}
                    style={{ cursor: 'pointer', marginRight: '12px', color: user.status === 'Active' ? '#eab308' : '#22c55e' }}
                    onClick={() => toggleStatus(user._id, user.status)}
                    role="img"
                    aria-label={user.status === 'Active' ? 'Deactivate' : 'Activate'}
                  >
                    {user.status === 'Active' ? <FaUserTimes /> : <FaUserCheck />}
                  </span>
                  <span
                    title="Delete"
                    style={{ cursor: 'pointer', color: 'red' }}
                    onClick={() => handleDelete(user._id)}
                    role="img"
                    aria-label="Delete"
                  >
                    <FaTrash />
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
