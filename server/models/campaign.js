const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  name: String,
  template: String,
  targetGroup: String,
  recipients: [
  {
    email: String,
    sent: { type: Boolean, default: false },
    clicked: { type: Boolean, default: false },
  }
],
  clicks: { type: Number, default: 0 }, // Optional: could remove if tracking per-user
  createdAt: { type: Date, default: Date.now },
  status: {
  type: String,
  enum: ['Active', 'Completed'],
  default: 'Active'
}
});

module.exports = mongoose.model('Campaign', campaignSchema);
