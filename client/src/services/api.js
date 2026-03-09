// Mock API Service with localStorage
// This fully replaces the backend for a demo experience without MongoDB setup

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getStorageObj = (key, defaultVal) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultVal;
};

const setStorageObj = (key, val) => {
    localStorage.setItem(key, JSON.stringify(val));
};

// Seed Jobs Data
const JOBS_DATA = [
    { _id: 'j1', title: 'Machine Learning Engineer', company: 'Google DeepMind', requiredSkills: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'Statistics'], location: 'Remote', description: 'Build and deploy ML models at scale.', experience: '2-4 years', salary: '$120k - $180k', type: 'Full-time', category: 'AI/ML' },
    { _id: 'j2', title: 'AI Engineer', company: 'OpenAI', requiredSkills: ['Python', 'PyTorch', 'NLP', 'Deep Learning', 'Machine Learning'], location: 'Remote', description: 'Develop cutting-edge AI systems.', experience: '3-5 years', salary: '$140k - $200k', type: 'Full-time', category: 'AI/ML' },
    { _id: 'j3', title: 'Data Scientist', company: 'Netflix', requiredSkills: ['Python', 'R', 'Machine Learning', 'SQL', 'Statistics', 'Data Analysis'], location: 'USA', description: 'Analyze data to improve recommendations.', experience: '2-4 years', salary: '$110k - $160k', type: 'Full-time', category: 'Data Science' },
    { _id: 'j4', title: 'Frontend Developer', company: 'Meta', requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript'], location: 'Remote', description: 'Build modern web interfaces.', experience: '1-3 years', salary: '$90k - $140k', type: 'Full-time', category: 'Web Development' },
    { _id: 'j5', title: 'Full Stack Developer', company: 'Startup Hub', requiredSkills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'], location: 'India', description: 'Build end-to-end web applications.', experience: '2-4 years', salary: '₹15L - ₹25L', type: 'Full-time', category: 'Web Development' },
    { _id: 'j6', title: 'Backend Developer', company: 'Amazon', requiredSkills: ['Node.js', 'Python', 'SQL', 'MongoDB', 'REST API', 'AWS'], location: 'Remote', description: 'Design scalable backend services.', experience: '2-5 years', salary: '$110k - $160k', type: 'Full-time', category: 'Backend' },
];

export const authAPI = {
    register: async (data) => {
        await delay(1000);
        const users = getStorageObj('mockUsers', []);
        if (users.find(u => u.email === data.email)) throw { response: { data: { message: 'User already exists' } } };
        const newUser = { ...data, _id: Date.now().toString(), token: 'mock-token', skills: [], education: 'B.Tech', experienceLevel: 'Beginner', preferredRole: 'Software Developer', preferredLocation: 'Remote' };
        users.push(newUser);
        setStorageObj('mockUsers', users);
        return { data: newUser };
    },
    login: async (data) => {
        await delay(800);
        const users = getStorageObj('mockUsers', []);
        const user = users.find(u => u.email === data.email && u.password === data.password);
        if (!user) throw { response: { data: { message: 'Invalid credentials' } } };
        return { data: { ...user, token: 'mock-token' } };
    },
    getProfile: async () => {
        return { data: getStorageObj('careerUser', {}) };
    },
    updateProfile: async (data) => {
        await delay(800);
        const users = getStorageObj('mockUsers', []);
        const currentUser = getStorageObj('careerUser', {});
        const index = users.findIndex(u => u._id === currentUser._id);
        const updated = { ...currentUser, ...data };
        if (index !== -1) { users[index] = updated; setStorageObj('mockUsers', users); }
        return { data: updated };
    },
};

const KNOWN_SKILLS = ['python', 'javascript', 'java', 'c++', 'html', 'css', 'react', 'node.js', 'sql', 'machine learning', 'data analysis', 'tensorflow', 'aws'];
function pseudoAnalyzeText(text) {
    const lowerText = text.toLowerCase();
    const extractedSkills = KNOWN_SKILLS.filter(s => lowerText.includes(s)).map(s => s.charAt(0).toUpperCase() + s.slice(1));
    if (extractedSkills.length === 0) extractedSkills.push('Python', 'JavaScript');
    return {
        extractedSkills,
        resumeScore: Math.floor(60 + Math.random() * 30),
        atsScore: Math.floor(50 + Math.random() * 40),
        education: 'B.Tech / Bachelor Degree',
        experience: 'Detected from text',
        suggestions: ['Include more technical keywords', 'Add links to GitHub projects', 'Highlight measurable achievements'],
        recommendedRoles: ['Full Stack Developer', 'Software Engineer', 'Machine Learning Engineer'].slice(0, 2 + Math.floor(Math.random() * 2))
    };
}

export const resumeAPI = {
    analyze: async (formData) => {
        await delay(1500);
        const res = pseudoAnalyzeText("Sample extracted text " + (formData.get?.('resume')?.name || ''));
        setStorageObj('mockLatestResume', res);
        return { data: res };
    },
    analyzeText: async (payload) => {
        await delay(1200);
        const res = pseudoAnalyzeText(payload?.text || '');
        setStorageObj('mockLatestResume', res);
        return { data: res };
    },
    getLatest: async () => {
        const res = getStorageObj('mockLatestResume', null);
        if (!res) throw new Error('No resume');
        return { data: res };
    },
};

export const jobAPI = {
    getAll: async (params) => {
        await delay(500);
        let jobs = [...JOBS_DATA];
        if (params?.category && params?.category !== 'All') jobs = jobs.filter(j => j.category === params.category);
        return { data: jobs };
    },
    recommend: async (skills) => {
        await delay(600);
        return { data: [...JOBS_DATA].sort(() => 0.5 - Math.random()).map(j => ({ ...j, matchScore: Math.floor(60 + Math.random() * 35) })) };
    },
    skillGap: async (data) => {
        await delay(800);
        const reqSkills = ['Python', 'SQL', 'Machine Learning', 'Docker'];
        const mySkills = data.skills || [];
        const missing = reqSkills.filter(s => !mySkills.includes(s));
        return {
            data: {
                targetRole: data.targetRole,
                yourSkills: mySkills.filter(s => reqSkills.includes(s)),
                missingSkills: missing,
                matchPercentage: missing.length === 0 ? 100 : Math.floor(40 + Math.random() * 40),
                suggestion: 'Focus on mastering ' + (missing[0] || 'advanced topics') + ' to increase your chances.'
            }
        };
    },
    save: async (jobId) => {
        await delay(300);
        const saved = getStorageObj('mockSavedJobs', []);
        const idx = saved.indexOf(jobId);
        let isSaved = false;
        if (idx >= 0) { saved.splice(idx, 1); }
        else { saved.push(jobId); isSaved = true; }
        setStorageObj('mockSavedJobs', saved);
        return { data: { saved: isSaved } };
    },
    getSaved: async () => {
        await delay(400);
        const savedIds = getStorageObj('mockSavedJobs', []);
        const jobs = JOBS_DATA.filter(j => savedIds.includes(j._id));
        return { data: jobs };
    },
};

export default {};
