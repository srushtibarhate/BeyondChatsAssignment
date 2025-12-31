const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    default: ''
  },
  originalUrl: {
    type: String,
    required: true
  },
  isUpdated: {
    type: Boolean,
    default: false
  },
  updatedContent: {
    type: String,
    default: ''
  },
  references: [{
    title: String,
    url: String
  }],
  scrapedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Article', articleSchema);
