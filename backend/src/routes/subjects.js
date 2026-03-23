const express = require('express');
const { Subject, Section, Video } = require('../models');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

// List all subjects
router.get('/', authenticate, async (req, res) => {
  try {
    const subjects = await Subject.findAll({
      attributes: ['id', 'title', 'description']
    });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get subject tree (sections and videos)
router.get('/:id/tree', authenticate, async (req, res) => {
  try {
    const subject = await Subject.findByPk(req.params.id, {
      include: [
        {
          model: Section,
          as: 'sections',
          include: [
            {
              model: Video,
              as: 'videos'
            }
          ]
        }
      ],
      order: [
        [{ model: Section, as: 'sections' }, 'order_index', 'ASC'],
        [{ model: Section, as: 'sections' }, { model: Video, as: 'videos' }, 'order_index', 'ASC']
      ]
    });

    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single subject detail
router.get('/:id', authenticate, async (req, res) => {
  try {
    const subject = await Subject.findByPk(req.params.id);
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
