const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    examDate: { type: Date, required: true },
    branch: { type: String, required: true },
    dailyHours: { type: Number, default: 4 },
    schedule: [{
        day: String,
        date: Date,
        subjects: [{ subject: String, topics: [String], durationMinutes: Number, completed: { type: Boolean, default: false } }]
    }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Timetable', timetableSchema);
