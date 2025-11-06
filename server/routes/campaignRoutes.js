const {
  sendPhishingEmail,
  generateEmailHTML,
} = require("../utils/emailService");
require("dotenv").config();
const express = require("express");
const router = express.Router();
const Campaign = require("../models/campaign");

// GET all campaigns
router.get("/", async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ error: "Server error fetching campaigns" });
  }
});

// POST new campaign (Save + Send Email)
router.post("/", async (req, res) => {
  console.log("📨 Received:", req.body);

  const { name, template, targetGroup, recipients } = req.body;

  if (
    !name ||
    !template ||
    !targetGroup ||
    !recipients ||
    !Array.isArray(recipients) ||
    recipients.length === 0
  ) {
    return res
      .status(400)
      .json({ error: "All fields including recipients[] are required" });
  }

  // Remove duplicates (case-insensitive)
  const uniqueRecipients = [
    ...new Set(recipients.map((email) => email.toLowerCase())),
  ];

  // Prepare the campaign instance but DO NOT save yet
  const newCampaign = new Campaign({
    name,
    template,
    targetGroup,
    recipients: uniqueRecipients.map((email) => ({
      email,
      sent: false,
      clicked: false,
    })),
  });

  try {
    let failedEmails = [];

    for (const recipient of newCampaign.recipients) {
  const email = recipient.email;
  const trackingURL = `${process.env.FRONTEND_BASE_URL}/user/phishingPage?campaignId=${newCampaign._id}&email=${encodeURIComponent(email)}`;
  const html = generateEmailHTML(template, trackingURL);
  const subject = `${name} - Internal Security Notification`;

  try {
    await sendPhishingEmail({ to: email, subject, html });
    recipient.sent = true; // mark as sent
  } catch (sendErr) {
    console.error(`❌ Failed to send email to ${email}:`, sendErr);
  }
}


    // If ALL failed, don’t save
    if (failedEmails.length === newCampaign.recipients.length) {
      return res
        .status(500)
        .json({ error: "All emails failed. Campaign was not saved." });
    }

    // Optionally, remove failed emails before saving
    if (failedEmails.length > 0) {
      newCampaign.recipients = newCampaign.recipients.filter(
        (r) => !failedEmails.includes(r.email)
      );
    }

    await newCampaign.save();

    res.status(201).json({
      message: "Campaign created",
      campaign: newCampaign,
      failedEmails,
    });
  } catch (err) {
    console.error("❌ Campaign creation failed:", err);
    res.status(500).json({ error: "Unexpected server error" });
  }
});

// DELETE campaign
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Campaign.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Campaign not found" });
    res.json({ message: "Campaign deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error deleting campaign" });
  }
});

// UPDATE campaign
router.put("/:id", async (req, res) => {
  try {
    const updated = await Campaign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

// Track phishing link click (per recipient)

router.post("/:id/track", async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: "Missing email query" });
  }

  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    const recipient = campaign.recipients.find(
      (r) => r.email.toLowerCase() === email.toLowerCase()
    );

    if (recipient && !recipient.clicked) {
      recipient.clicked = true;
      await campaign.save();
    }

    res.json({ message: "Click tracked" });
  } catch (err) {
    console.error("❌ Tracking error:", err);
    res.status(500).json({ error: "Failed to track click" });
  }
});

// PUT /api/campaigns/:id/status
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!['Active', 'Completed'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    const updated = await Campaign.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status' });
  }
});


module.exports = router;
