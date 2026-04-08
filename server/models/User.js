const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, minlength: 6, select: false },
    googleId: { type: String },
    avatar: { type: String, default: '' },
    branch: { type: String, enum: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil'], required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    streak: { type: Number, default: 0 },
    lastActiveDate: { type: Date },
    totalStudyMinutes: { type: Number, default: 0 },
    bookmarks: [{ type: String }],
    dailyGoalMinutes: { type: Number, default: 60 },
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    progress: [{
        topic: String,
        subject: String,
        score: Number,
        completedAt: { type: Date, default: Date.now }
    }],
    studyLog: [{
        date: { type: Date, default: Date.now },
        minutes: Number,
        subject: String
    }],
    createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function () {
    if (!this.isModified('password') || !this.password) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (entered) {
    return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);
