const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc  Register user
// @route POST /api/auth/register
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please fill all required fields' });
        }
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: 'User already exists with this email' });

        const user = await User.create({ name, email, password });
        res.status(201).json({
            _id: user._id, name: user.name, email: user.email,
            token: generateToken(user._id)
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc  Login user
// @route POST /api/auth/login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        res.json({
            _id: user._id, name: user.name, email: user.email,
            education: user.education, skills: user.skills,
            experienceLevel: user.experienceLevel, preferredRole: user.preferredRole,
            preferredLocation: user.preferredLocation, bio: user.bio,
            token: generateToken(user._id)
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc  Get profile
// @route GET /api/auth/profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc  Update profile
// @route PUT /api/auth/profile
const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const { name, education, skills, experienceLevel, preferredRole, preferredLocation, bio, githubProfile } = req.body;
        if (name) user.name = name;
        if (education) user.education = education;
        if (skills) user.skills = skills;
        if (experienceLevel) user.experienceLevel = experienceLevel;
        if (preferredRole) user.preferredRole = preferredRole;
        if (preferredLocation) user.preferredLocation = preferredLocation;
        if (bio !== undefined) user.bio = bio;
        if (githubProfile !== undefined) user.githubProfile = githubProfile;
        const updated = await user.save();
        res.json({ ...updated._doc, password: undefined, token: req.headers.authorization.split(' ')[1] });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { register, login, getProfile, updateProfile };
