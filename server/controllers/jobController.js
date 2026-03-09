const Job = require('../models/Job');
const SavedJob = require('../models/SavedJob');

const JOBS_DATA = [
    { title: 'Machine Learning Engineer', company: 'Google DeepMind', requiredSkills: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'Statistics'], location: 'Remote', description: 'Build and deploy ML models at scale.', experience: '2-4 years', salary: '$120k - $180k', type: 'Full-time', category: 'AI/ML' },
    { title: 'AI Engineer', company: 'OpenAI', requiredSkills: ['Python', 'PyTorch', 'NLP', 'Deep Learning', 'Machine Learning'], location: 'Remote', description: 'Develop cutting-edge AI systems.', experience: '3-5 years', salary: '$140k - $200k', type: 'Full-time', category: 'AI/ML' },
    { title: 'Data Scientist', company: 'Netflix', requiredSkills: ['Python', 'R', 'Machine Learning', 'SQL', 'Statistics', 'Data Analysis'], location: 'USA', description: 'Analyze data to improve recommendations.', experience: '2-4 years', salary: '$110k - $160k', type: 'Full-time', category: 'Data Science' },
    { title: 'Frontend Developer', company: 'Meta', requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript'], location: 'Remote', description: 'Build modern web interfaces.', experience: '1-3 years', salary: '$90k - $140k', type: 'Full-time', category: 'Web Development' },
    { title: 'Full Stack Developer', company: 'Startup Hub', requiredSkills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'], location: 'India', description: 'Build end-to-end web applications.', experience: '2-4 years', salary: '₹15L - ₹25L', type: 'Full-time', category: 'Web Development' },
    { title: 'Backend Developer', company: 'Amazon', requiredSkills: ['Node.js', 'Python', 'SQL', 'MongoDB', 'REST API', 'AWS'], location: 'Remote', description: 'Design scalable backend services.', experience: '2-5 years', salary: '$110k - $160k', type: 'Full-time', category: 'Backend' },
    { title: 'DevOps Engineer', company: 'Microsoft', requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Git', 'Bash'], location: 'USA', description: 'Automate deployment pipelines.', experience: '3-5 years', salary: '$100k - $150k', type: 'Full-time', category: 'DevOps' },
    { title: 'React Native Developer', company: 'Swiggy', requiredSkills: ['React Native', 'JavaScript', 'iOS', 'Android', 'Redux'], location: 'India', description: 'Build cross-platform mobile apps.', experience: '1-3 years', salary: '₹12L - ₹20L', type: 'Full-time', category: 'Mobile' },
    { title: 'Data Analyst', company: 'Flipkart', requiredSkills: ['SQL', 'Python', 'Excel', 'Tableau', 'Data Analysis', 'Power BI'], location: 'India', description: 'Analyze business metrics and KPIs.', experience: '1-2 years', salary: '₹8L - ₹15L', type: 'Full-time', category: 'Data Science' },
    { title: 'Cloud Architect', company: 'Accenture', requiredSkills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Microservices'], location: 'Remote', description: 'Design and implement cloud solutions.', experience: '5+ years', salary: '$130k - $200k', type: 'Full-time', category: 'Cloud' },
    { title: 'Python Developer', company: 'Infosys', requiredSkills: ['Python', 'Django', 'Flask', 'SQL', 'REST API'], location: 'India', description: 'Build Python-based web applications.', experience: '1-3 years', salary: '₹8L - ₹14L', type: 'Full-time', category: 'Backend' },
    { title: 'UI/UX Developer', company: 'Adobe', requiredSkills: ['HTML', 'CSS', 'JavaScript', 'Figma', 'React'], location: 'Remote', description: 'Create stunning user experiences.', experience: '2-4 years', salary: '$80k - $120k', type: 'Full-time', category: 'Design/Dev' },
    { title: 'Junior Web Developer', company: 'TCS', requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React'], location: 'India', description: 'Entry-level web development role.', experience: 'Fresher', salary: '₹4L - ₹7L', type: 'Full-time', category: 'Web Development' },
    { title: 'Data Engineer', company: 'Zepto', requiredSkills: ['Python', 'SQL', 'Spark', 'Kafka', 'AWS', 'MongoDB'], location: 'India', description: 'Build data pipelines and infrastructure.', experience: '2-4 years', salary: '₹18L - ₹30L', type: 'Full-time', category: 'Data Engineering' },
    { title: 'NLP Engineer', company: 'Anthropic', requiredSkills: ['Python', 'NLP', 'TensorFlow', 'PyTorch', 'Machine Learning'], location: 'Remote', description: 'Develop NLP models and pipelines.', experience: '2-4 years', salary: '$130k - $180k', type: 'Full-time', category: 'AI/ML' },
];

// Seed jobs once
const seedJobs = async () => {
    try {
        const count = await Job.countDocuments();
        if (count === 0) {
            await Job.insertMany(JOBS_DATA);
            console.log('✅ Jobs seeded');
        }
    } catch (err) {
        console.error('Job seed error:', err);
    }
};

// @route GET /api/jobs
const getAllJobs = async (req, res) => {
    try {
        await seedJobs();
        const { category, location, search } = req.query;
        const filter = { isActive: true };
        if (category) filter.category = category;
        if (location) filter.location = { $regex: location, $options: 'i' };
        if (search) filter.title = { $regex: search, $options: 'i' };
        const jobs = await Job.find(filter).sort({ postedAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @route POST /api/jobs/recommend
const recommendJobs = async (req, res) => {
    try {
        await seedJobs();
        const { skills } = req.body;
        if (!skills || !skills.length) {
            const all = await Job.find({ isActive: true }).limit(8);
            return res.json(all);
        }
        const lowerSkills = skills.map(s => s.toLowerCase());
        const jobs = await Job.find({ isActive: true });
        const scored = jobs.map(job => {
            const jobSkills = job.requiredSkills.map(s => s.toLowerCase());
            const match = jobSkills.filter(s => lowerSkills.some(us => us.includes(s) || s.includes(us))).length;
            const matchPct = Math.round((match / jobSkills.length) * 100);
            return { ...job.toObject(), matchScore: matchPct };
        });
        scored.sort((a, b) => b.matchScore - a.matchScore);
        res.json(scored.slice(0, 10));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @route POST /api/jobs/skill-gap
const skillGapAnalysis = async (req, res) => {
    try {
        const { skills, targetRole } = req.body;
        if (!targetRole) return res.status(400).json({ message: 'Target role required' });
        const job = await Job.findOne({ title: { $regex: targetRole, $options: 'i' } });
        if (!job) return res.status(404).json({ message: 'Role not found' });
        const lowerUserSkills = skills.map(s => s.toLowerCase());
        const required = job.requiredSkills;
        const hasSkills = required.filter(s => lowerUserSkills.includes(s.toLowerCase()));
        const missing = required.filter(s => !lowerUserSkills.includes(s.toLowerCase()));
        const matchPct = Math.round((hasSkills.length / required.length) * 100);
        const suggestion = missing.length
            ? `Learn ${missing.slice(0, 3).join(', ')} to significantly improve your chances for ${job.title}.`
            : `You are well-qualified for ${job.title}! Apply with confidence.`;
        res.json({ targetRole: job.title, yourSkills: hasSkills, missingSkills: missing, matchPercentage: matchPct, suggestion });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @route POST /api/jobs/save/:id
const saveJob = async (req, res) => {
    try {
        const existing = await SavedJob.findOne({ userId: req.user._id, jobId: req.params.id });
        if (existing) {
            await SavedJob.deleteOne({ _id: existing._id });
            return res.json({ saved: false, message: 'Job removed from saved' });
        }
        await SavedJob.create({ userId: req.user._id, jobId: req.params.id });
        res.json({ saved: true, message: 'Job saved successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @route GET /api/jobs/saved
const getSavedJobs = async (req, res) => {
    try {
        const saved = await SavedJob.find({ userId: req.user._id }).populate('jobId');
        res.json(saved.map(s => s.jobId));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getAllJobs, recommendJobs, skillGapAnalysis, saveJob, getSavedJobs };
