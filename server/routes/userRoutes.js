const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile, updateProfile, updateStreak, toggleBookmark, getLeaderboard, getAllUsers } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', registerUser);
router.post('/login', authUser);
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateProfile);
router.post('/streak', protect, updateStreak);
router.post('/bookmark', protect, toggleBookmark);
router.get('/leaderboard', protect, getLeaderboard);
router.get('/all', protect, adminOnly, getAllUsers);

module.exports = router;
