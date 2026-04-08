const express = require('express');
const router = express.Router();
const { generateTimetable, getTimetable, markComplete } = require('../controllers/timetableController');
const { protect } = require('../middleware/authMiddleware');

router.post('/generate', protect, generateTimetable);
router.get('/', protect, getTimetable);
router.post('/complete', protect, markComplete);

module.exports = router;
