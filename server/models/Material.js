const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    title: { type: String, required: true },
    branch: { type: String, enum: ['General', 'CSE', 'ECE', 'EEE', 'Mechanical', 'Civil'], required: true },
    subject: { type: String, required: true },
    topic: { type: String, required: true },
    description: { type: String, default: '' },
    type: { type: String, enum: ['notes', 'formula', 'revision', 'pyq'], required: true },
    year: { type: Number },
    keyPoints: [{ type: String }],
    formulas: [{ type: String }],
    content: { type: String, default: '' },
    fileUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Material', materialSchema);
