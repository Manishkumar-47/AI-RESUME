const express = require('express');
const router = express.Router();
const { getAllJobs, recommendJobs, skillGapAnalysis, saveJob, getSavedJobs } = require('../controllers/jobController');
const { protect } = require('../middleware/auth');

router.get('/', getAllJobs);
router.post('/recommend', recommendJobs);
router.post('/skill-gap', skillGapAnalysis);
router.post('/save/:id', protect, saveJob);
router.get('/saved', protect, getSavedJobs);

module.exports = router;
