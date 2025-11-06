import React, { useState } from 'react';
import './createCampaign.css';
import axios from '../../../api/axios';
import Papa from 'papaparse';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateCampaign = () => {
  const [campaignName, setCampaignName] = useState('');
  const [template, setTemplate] = useState('');
  const [targetGroup, setTargetGroup] = useState('');
  const [recipients, setRecipients] = useState('');
  const [error, setError] = useState('');
  const [uploadInfo, setUploadInfo] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!campaignName || !template || !targetGroup || !recipients) {
      setError('Please fill in all fields and at least one recipient.');
      return;
    }

    try {
      const emailList = recipients
        .split(',')
        .map(email => email.trim())
        .filter(email => email);

      const newCampaign = {
        name: campaignName,
        template,
        targetGroup,
        recipients: emailList,
      };

      await axios.post('/api/campaigns', newCampaign);

      toast.success(`Campaign created successfully`, {
        position: 'top-right',
        autoClose: 3000,
      });

      // Reset form
      setCampaignName('');
      setTemplate('');
      setTargetGroup('');
      setRecipients('');
      setError('');
      setUploadInfo('');
    } catch (err) {
      console.error('❌ Submission error:', err);
      toast.error('⚠️ Failed to save campaign to backend', {
        position: 'top-right',
        autoClose: 3000,
      });
    }
  };

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (results) => {
        const emailsFromFile = results.data.flat().map(email => email.trim());
        const combinedEmails = [...new Set([
          ...recipients.split(',').map(email => email.trim()),
          ...emailsFromFile,
        ])].filter(email => email);

        setRecipients(combinedEmails.join(','));
        setUploadInfo(`📥 ${emailsFromFile.length} emails uploaded from CSV.`);
      },
    });
  };

  return (
    <div className="campaign-container">
      <ToastContainer />
      <h2>Create Phishing Campaign</h2>

      {error && <div className="error-box">{error}</div>}
      {uploadInfo && <div className="upload-info">{uploadInfo}</div>}

      {template && (
        <div className="template-preview">
          <h4>Template Preview: {template}</h4>
          {template === 'Office365' && (
            <p><strong>Subject:</strong> Action Required - Office 365 Password Expiry<br />
              <strong>Message:</strong> Your password expires in 24 hours. Click <a href="#">here</a> to reset.</p>
          )}
          {template === 'HR_Payslip' && (
            <p><strong>Subject:</strong> View Your Updated Payslip<br />
              <strong>Message:</strong> Your latest HR payslip is ready. <br /> Log in <a href="#">here</a> to view.</p>
          )}
          {template === 'CovidNotice' && (
            <p><strong>Subject:</strong> COVID-19 Safety Compliance Notice<br />
              <strong>Message:</strong> Please complete your health status form <a href="#">here</a>.</p>
          )}
        </div>
      )}

      <form className="campaign-form" onSubmit={handleSubmit}>
        <label>Campaign Name:</label>
        <input
          type="text"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
          placeholder="e.g., Salary Update Test"
        />

        <label>Select Template:</label>
        <select value={template} onChange={(e) => setTemplate(e.target.value)}>
          <option value="">-- Select Template --</option>
          <option value="Office365">Fake Office 365 Login</option>
          <option value="HR_Payslip">HR Payslip Email</option>
          <option value="CovidNotice">COVID-19 Update Alert</option>
        </select>

        <label>Target Group:</label>
        <input
          type="text"
          value={targetGroup}
          onChange={(e) => setTargetGroup(e.target.value)}
          placeholder="e.g., IT Dept, All Staff"
        />

        <label>Recipients (comma-separated emails):</label>
        <textarea
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          placeholder="e.g., user1@example.com, user2@example.com"
          rows={3}
        />

        <label>Upload CSV of Emails:</label>
        <input type="file" accept=".csv" onChange={handleCSVUpload} />

        <button type="submit">Launch Campaign</button>
      </form>
    </div>
  );
};

export default CreateCampaign;
