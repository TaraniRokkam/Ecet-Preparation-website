const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizById, submitQuizResult, getUserResults, createQuiz, deleteQuiz } = require('../controllers/quizController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getQuizzes);
router.get('/results', protect, getUserResults);
router.post('/submit', protect, submitQuizResult);
router.get('/:id', protect, getQuizById);
router.post('/', protect, adminOnly, createQuiz);
router.delete('/:id', protect, adminOnly, deleteQuiz);

module.exports = router;
