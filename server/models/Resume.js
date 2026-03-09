const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    originalText: { type: String, default: '' },
    extractedSkills: [{ type: String }],
    education: { type: String, default: '' },
    experience: { type: String, default: '' },
    resumeScore: { type: Number, default: 0, min: 0, max: 100 },
    atsScore: { type: Number, default: 0, min: 0, max: 100 },
    suggestions: [{ type: String }],
    recommendedRoles: [{ type: String }],
    missingSkills: [{ type: String }],
    analyzedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', resumeSchema);
