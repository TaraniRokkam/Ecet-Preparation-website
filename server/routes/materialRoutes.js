const express = require('express');
const router = express.Router();
const { getMaterials, getMaterialById, createMaterial, deleteMaterial } = require('../controllers/materialController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getMaterials);
router.get('/:id', protect, getMaterialById);
router.post('/', protect, adminOnly, createMaterial);
router.delete('/:id', protect, adminOnly, deleteMaterial);

module.exports = router;
