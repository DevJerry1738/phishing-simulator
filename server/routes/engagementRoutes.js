const express = require('express');// Import express
const router = express.Router();// Create a new router instance
const Campaign = require('../models/campaign');// Import the Campaign model

router.post('/track-click', async (req, res) => {// Endpoint to track clicks on phishing links
  const { campaignId } = req.body;

  try {
    const campaign = await Campaign.findById(campaignId);
    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });

    campaign.clicks = (campaign.clicks || 0) + 1;
    await campaign.save();

    res.json({ message: 'Click tracked' });
  } catch (err) {
    console.error('Click tracking error:', err);
    res.status(500).json({ error: 'Server error tracking click' });
  }
});

module.exports = router;
