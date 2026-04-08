const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    branch: { type: String, enum: ['General', 'CSE', 'ECE', 'EEE', 'Mechanical', 'Civil'], required: true },
    topic: { type: String, required: true },
    content: { type: String, default: '' },
    summary: { type: String, default: '' },
    formulas: [{ type: String }],
    keyPoints: [{ type: String }],
    fileUrl: { type: String, default: '' },
    type: { type: String, enum: ['notes', 'formula', 'pdf', 'revision'], default: 'notes' },
    order: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Note', noteSchema);
