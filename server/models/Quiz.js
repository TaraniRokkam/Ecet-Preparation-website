const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
    title: { type: String, required: true },
    branch: { type: String, enum: ['General', 'CSE', 'ECE', 'EEE', 'Mechanical', 'Civil'], required: true },
    subject: { type: String, required: true },
    topic: { type: String, required: true },
    type: { type: String, enum: ['topic', 'subject', 'mock', 'previous'], default: 'topic' },
    year: { type: Number },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    questionCount: { type: Number, default: 0 },
    questions: [{
        question: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctAnswer: { type: String, required: true },
        explanation: { type: String, default: '' }
    }],
    timerInMinutes: { type: Number, default: 30 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', quizSchema);
