const Note = require('../models/Note');

const getNotes = async (req, res) => {
    try {
        const { branch, subject, type } = req.query;
        const filter = {};
        if (branch) filter.branch = { $in: [branch, 'General'] };
        if (subject) filter.subject = subject;
        if (type) filter.type = type;
        const notes = await Note.find(filter).sort({ subject: 1, order: 1 });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getNoteById = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: 'Note not found' });
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createNote = async (req, res) => {
    try {
        const note = await Note.create(req.body);
        res.status(201).json(note);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(note);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteNote = async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.json({ message: 'Note deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getNotes, getNoteById, createNote, updateNote, deleteNote };
