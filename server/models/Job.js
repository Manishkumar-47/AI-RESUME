const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, default: 'Tech Company' },
    requiredSkills: [{ type: String }],
    location: { type: String, default: 'Remote' },
    description: { type: String, default: '' },
    experience: { type: String, default: 'Fresher' },
    salary: { type: String, default: 'Competitive' },
    type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'], default: 'Full-time' },
    category: { type: String, default: 'Technology' },
    postedAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Job', jobSchema);
