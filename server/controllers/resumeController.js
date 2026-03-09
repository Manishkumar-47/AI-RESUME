const Resume = require('../models/Resume');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const KNOWN_SKILLS = [
    'python', 'javascript', 'java', 'c++', 'c#', 'typescript', 'go', 'rust', 'kotlin', 'swift',
    'html', 'css', 'react', 'angular', 'vue', 'node.js', 'nodejs', 'express', 'django', 'flask',
    'spring', 'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'firebase',
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit-learn',
    'data analysis', 'data science', 'pandas', 'numpy', 'matplotlib', 'tableau',
    'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'git', 'linux', 'bash',
    'graphql', 'rest api', 'microservices', 'agile', 'scrum',
    'flutter', 'react native', 'android', 'ios',
    'php', 'laravel', 'ruby', 'rails', 'scala', 'r',
    'excel', 'power bi', 'nlp', 'computer vision', 'statistics'
];

const JOB_SKILL_MAP = [
    {
        role: 'Machine Learning Engineer',
        skills: ['python', 'machine learning', 'tensorflow', 'pytorch', 'scikit-learn', 'deep learning', 'data analysis'],
        minMatch: 2
    },
    {
        role: 'Data Scientist',
        skills: ['python', 'r', 'statistics', 'machine learning', 'data analysis', 'pandas', 'numpy', 'sql', 'tableau'],
        minMatch: 2
    },
    {
        role: 'AI Engineer',
        skills: ['python', 'tensorflow', 'pytorch', 'nlp', 'computer vision', 'deep learning', 'machine learning'],
        minMatch: 2
    },
    {
        role: 'Frontend Developer',
        skills: ['html', 'css', 'javascript', 'react', 'angular', 'vue', 'typescript'],
        minMatch: 2
    },
    {
        role: 'Backend Developer',
        skills: ['node.js', 'nodejs', 'express', 'python', 'java', 'django', 'flask', 'sql', 'mongodb', 'rest api'],
        minMatch: 2
    },
    {
        role: 'Full Stack Developer',
        skills: ['javascript', 'react', 'node.js', 'nodejs', 'mongodb', 'sql', 'html', 'css'],
        minMatch: 3
    },
    {
        role: 'DevOps Engineer',
        skills: ['docker', 'kubernetes', 'aws', 'azure', 'gcp', 'linux', 'bash', 'git'],
        minMatch: 2
    },
    {
        role: 'Mobile Developer',
        skills: ['flutter', 'react native', 'android', 'ios', 'kotlin', 'swift', 'java'],
        minMatch: 2
    },
    {
        role: 'Cloud Architect',
        skills: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'microservices'],
        minMatch: 2
    },
    {
        role: 'Database Administrator',
        skills: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'oracle'],
        minMatch: 2
    }
];

function extractSkillsFromText(text) {
    const lowerText = text.toLowerCase();
    const found = [];
    for (const skill of KNOWN_SKILLS) {
        if (lowerText.includes(skill)) {
            found.push(skill.charAt(0).toUpperCase() + skill.slice(1));
        }
    }
    return [...new Set(found)];
}

function computeScores(extractedSkills, text) {
    const skillScore = Math.min(extractedSkills.length * 8, 50);
    const wordCount = text.split(/\s+/).length;
    const lengthScore = Math.min(wordCount / 10, 20);
    const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text) ? 5 : 0;
    const hasPhone = /(\+?\d[\d\s\-()]{7,})/g.test(text) ? 5 : 0;
    const hasLinkedIn = /linkedin/i.test(text) ? 5 : 0;
    const hasGithub = /github/i.test(text) ? 5 : 0;
    const hasProjects = /project/i.test(text) ? 5 : 0;
    const hasEducation = /education|university|college|degree|btech|b\.tech|bca|mca/i.test(text) ? 5 : 0;

    const resumeScore = Math.min(
        Math.round(skillScore + lengthScore + hasEmail + hasPhone + hasLinkedIn + hasGithub),
        100
    );
    const atsScore = Math.min(
        Math.round(skillScore * 0.8 + hasEmail * 2 + hasPhone * 2 + hasProjects * 3 + hasEducation * 3 + hasLinkedIn * 2),
        100
    );
    return { resumeScore: Math.max(resumeScore, 40), atsScore: Math.max(atsScore, 35) };
}

function generateSuggestions(extractedSkills, text, atsScore) {
    const suggestions = [];
    const lowerText = text.toLowerCase();
    if (!lowerText.includes('github')) suggestions.push('Add your GitHub profile URL');
    if (!lowerText.includes('linkedin')) suggestions.push('Include your LinkedIn profile link');
    if (!lowerText.includes('project')) suggestions.push('Add at least 2-3 technical projects with descriptions');
    if (!lowerText.includes('internship') && !lowerText.includes('experience')) suggestions.push('Add internship or work experience');
    if (extractedSkills.length < 5) suggestions.push('List more relevant technical skills');
    if (!/\d+%|improved|reduced|increased|built|developed|designed/i.test(text)) suggestions.push('Add measurable achievements (e.g., "Improved performance by 30%")');
    if (!lowerText.includes('certification') && !lowerText.includes('certificate')) suggestions.push('Add relevant certifications or courses');
    if (atsScore < 70) suggestions.push('Use more industry-standard keywords related to your target role');
    if (suggestions.length === 0) suggestions.push('Your resume looks strong! Keep it updated.');
    return suggestions;
}

function recommendRoles(extractedSkills) {
    const lowerSkills = extractedSkills.map(s => s.toLowerCase());
    const matched = [];
    for (const entry of JOB_SKILL_MAP) {
        const overlap = entry.skills.filter(s => lowerSkills.includes(s));
        if (overlap.length >= entry.minMatch) {
            matched.push({ role: entry.role, matchCount: overlap.length });
        }
    }
    matched.sort((a, b) => b.matchCount - a.matchCount);
    return matched.slice(0, 5).map(m => m.role);
}

// Storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowed = ['.pdf', '.doc', '.docx', '.txt'];
        if (allowed.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
        else cb(new Error('Only PDF/DOC/DOCX/TXT allowed'));
    },
    limits: { fileSize: 5 * 1024 * 1024 }
});

// @route POST /api/resume/analyze
const analyzeResume = async (req, res) => {
    try {
        let text = req.body.text || '';

        if (req.file) {
            const ext = path.extname(req.file.originalname).toLowerCase();
            const filePath = req.file.path;
            try {
                if (ext === '.pdf') {
                    const pdfParse = require('pdf-parse');
                    const dataBuffer = fs.readFileSync(filePath);
                    const data = await pdfParse(dataBuffer);
                    text = data.text;
                } else if (ext === '.docx') {
                    const mammoth = require('mammoth');
                    const result = await mammoth.extractRawText({ path: filePath });
                    text = result.value;
                } else {
                    text = fs.readFileSync(filePath, 'utf8');
                }
                fs.unlinkSync(filePath);
            } catch (e) {
                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                text = req.body.text || 'Sample resume content with Python JavaScript Machine Learning SQL HTML CSS';
            }
        }

        if (!text || text.trim().length < 10) {
            text = 'Sample resume content with Python JavaScript Machine Learning SQL HTML CSS Data Analysis';
        }

        const extractedSkills = extractSkillsFromText(text);
        const { resumeScore, atsScore } = computeScores(extractedSkills, text);
        const suggestions = generateSuggestions(extractedSkills, text, atsScore);
        const recommendedRoles = recommendRoles(extractedSkills);

        const educationMatch = text.match(/B\.?Tech|BCA|MCA|MBA|B\.?Sc|Master|Bachelor|Engineer/i);
        const education = educationMatch ? educationMatch[0] : 'Not specified';
        const expMatch = text.match(/(\d+)\s*(year|yr)s?\s*(of\s*)?experience/i);
        const experience = expMatch ? `${expMatch[1]} year(s)` : 'Not specified';

        let resume = null;
        if (req.user) {
            resume = await Resume.findOneAndUpdate(
                { userId: req.user._id },
                { userId: req.user._id, originalText: text.substring(0, 5000), extractedSkills, education, experience, resumeScore, atsScore, suggestions, recommendedRoles, missingSkills: [], analyzedAt: new Date() },
                { upsert: true, new: true }
            );
        }

        res.json({ extractedSkills, education, experience, resumeScore, atsScore, suggestions, recommendedRoles, resumeId: resume?._id });
    } catch (err) {
        console.error('Resume analyze error:', err);
        res.status(500).json({ message: err.message });
    }
};

// @route GET /api/resume/latest
const getLatestResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({ userId: req.user._id }).sort({ analyzedAt: -1 });
        if (!resume) return res.status(404).json({ message: 'No resume analysis found' });
        res.json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { analyzeResume, getLatestResume, upload };
