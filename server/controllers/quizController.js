const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const User = require('../models/User');

const getQuizzes = async (req, res) => {
    try {
        const { branch, type, subject } = req.query;
        const filter = {};
        if (branch) filter.branch = { $in: [branch, 'General'] };
        if (type) filter.type = type;
        if (subject) filter.subject = subject;

        const quizzes = await Quiz.find(filter).select('-questions').lean();

        // Get all results for this user to mark completed quizzes
        const completedResults = await Result.find({ user: req.user._id })
            .select('quiz score submittedAt')
            .sort({ submittedAt: -1 })
            .lean();

        // Build a map: quizId -> latest result
        const resultMap = {};
        completedResults.forEach(r => {
            const qid = r.quiz.toString();
            if (!resultMap[qid]) resultMap[qid] = r; // first = latest due to sort
        });

        const result = quizzes.map(q => ({
            ...q,
            questionCount: q.questionCount || 0,
            completed: !!resultMap[q._id.toString()],
            lastScore: resultMap[q._id.toString()]?.score ?? null,
            lastAttempt: resultMap[q._id.toString()]?.submittedAt ?? null,
            attemptCount: completedResults.filter(r => r.quiz.toString() === q._id.toString()).length
        }));

        // Sort: incomplete first, completed last
        result.sort((a, b) => {
            if (a.completed === b.completed) return 0;
            return a.completed ? 1 : -1;
        });

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
        res.json(quiz);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const submitQuizResult = async (req, res) => {
    const { quizId, score, totalQuestions, correctAnswers, wrongAnswers, timeTaken, answers } = req.body;
    try {
        const result = await Result.create({
            user: req.user._id,
            quiz: quizId,
            score,
            totalQuestions,
            correctAnswers,
            wrongAnswers,
            timeTaken: timeTaken || 0,
            answers: answers || []
        });
        const quiz = await Quiz.findById(quizId);
        if (quiz) {
            const user = await User.findById(req.user._id);
            user.progress.push({ topic: quiz.topic, subject: quiz.subject, score, completedAt: Date.now() });
            await user.save();
        }
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getUserResults = async (req, res) => {
    try {
        const results = await Result.find({ user: req.user._id })
            .populate('quiz', 'title subject topic type')
            .sort({ submittedAt: -1 });
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createQuiz = async (req, res) => {
    try {
        const body = req.body;
        if (body.questions) body.questionCount = body.questions.length;
        const quiz = await Quiz.create(body);
        res.status(201).json(quiz);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteQuiz = async (req, res) => {
    try {
        await Quiz.findByIdAndDelete(req.params.id);
        res.json({ message: 'Quiz deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getQuizzes, getQuizById, submitQuizResult, getUserResults, createQuiz, deleteQuiz };
