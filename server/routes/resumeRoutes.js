const express = require('express');
const router = express.Router();
const { analyzeResume, getLatestResume, upload } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');

// Allow both authenticated and guest analysis
router.post('/analyze', (req, res, next) => {
    upload.single('resume')(req, res, (err) => {
        if (err) return res.status(400).json({ message: err.message });
        next();
    });
}, analyzeResume);

router.get('/latest', protect, getLatestResume);

module.exports = router;
