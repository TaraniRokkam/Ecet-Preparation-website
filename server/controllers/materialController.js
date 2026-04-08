const Material = require('../models/Material');

const getMaterials = async (req, res) => {
    try {
        const { branch, subject, type } = req.query;
        const filter = {};
        if (branch) filter.branch = { $in: [branch, 'General'] };
        if (subject) filter.subject = subject;
        if (type) filter.type = type;
        const materials = await Material.find(filter).sort({ branch: 1, subject: 1, order: 1 });
        res.json(materials);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getMaterialById = async (req, res) => {
    try {
        const material = await Material.findById(req.params.id);
        if (!material) return res.status(404).json({ message: 'Material not found' });
        res.json(material);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createMaterial = async (req, res) => {
    try {
        const material = await Material.create(req.body);
        res.status(201).json(material);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteMaterial = async (req, res) => {
    try {
        await Material.findByIdAndDelete(req.params.id);
        res.json({ message: 'Material deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getMaterials, getMaterialById, createMaterial, deleteMaterial };
