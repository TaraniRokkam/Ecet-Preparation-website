const User = require('../models/User');
const { generateToken } = require('../utils/generateToken');

const registerUser = async (req, res) => {
    try {
        const { name, email, password, branch } = req.body;
        if (await User.findOne({ email })) return res.status(400).json({ message: 'User already exists' });
        const user = await User.create({ name, email, password, branch });
        res.status(201).json({ _id: user._id, name: user.name, email: user.email, branch: user.branch, role: user.role, streak: user.streak, theme: user.theme, token: generateToken(user._id) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const authUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid email or password' });
        res.json({ _id: user._id, name: user.name, email: user.email, branch: user.branch, role: user.role, streak: user.streak, theme: user.theme, token: generateToken(user._id) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        const { name, branch, dailyGoalMinutes, theme } = req.body;
        if (name) user.name = name;
        if (branch) user.branch = branch;
        if (dailyGoalMinutes) user.dailyGoalMinutes = dailyGoalMinutes;
        if (theme) user.theme = theme;
        await user.save();
        res.json({ _id: user._id, name: user.name, email: user.email, branch: user.branch, role: user.role, streak: user.streak, theme: user.theme, token: generateToken(user._id) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateStreak = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const today = new Date().toDateString();
        const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate).toDateString() : null;
        if (lastActive !== today) {
            const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
            user.streak = lastActive === yesterday.toDateString() ? user.streak + 1 : 1;
            user.lastActiveDate = new Date();
            await user.save();
        }
        res.json({ streak: user.streak });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const toggleBookmark = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const { topicId } = req.body;
        const idx = user.bookmarks.indexOf(topicId);
        if (idx > -1) user.bookmarks.splice(idx, 1);
        else user.bookmarks.push(topicId);
        await user.save();
        res.json({ bookmarks: user.bookmarks });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getLeaderboard = async (req, res) => {
    try {
        const users = await User.find({ role: 'student' })
            .select('name branch streak progress')
            .sort({ streak: -1 })
            .limit(20);
        const board = users.map(u => ({
            _id: u._id,
            name: u.name,
            branch: u.branch,
            streak: u.streak,
            quizzesTaken: u.progress.length,
            avgScore: u.progress.length > 0 ? (u.progress.reduce((a, c) => a + c.score, 0) / u.progress.length).toFixed(1) : 0
        }));
        res.json(board);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { registerUser, authUser, getUserProfile, updateProfile, updateStreak, toggleBookmark, getLeaderboard, getAllUsers };
