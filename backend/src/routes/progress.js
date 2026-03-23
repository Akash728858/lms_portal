const express = require('express');
const { VideoProgress, Video } = require('../models');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

// Update progress (position and optionally mark completed)
router.post('/update', authenticate, async (req, res) => {
  try {
    const { video_id, position, completed } = req.body;
    const user_id = req.user.id;

    let [progress, created] = await VideoProgress.findOrCreate({
      where: { user_id, video_id },
      defaults: { position: position || 0, completed: completed || false }
    });

    if (!created) {
      progress.position = position !== undefined ? position : progress.position;
      // Only allow marking as complete, not un-completing
      if (completed) progress.completed = true;
      progress.last_watched_at = new Date();
      await progress.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user progress list for a subject's videos
// Useful for the sidebar to show locked/unlocked status
router.get('/subject/:subjectId', authenticate, async (req, res) => {
  try {
    const { Section, Video } = require('../models');
    const user_id = req.user.id;

    // Get all videos in subject to get their IDs
    const sections = await Section.findAll({
      where: { subject_id: req.params.subjectId },
      include: [{ model: Video, as: 'videos', attributes: ['id'] }]
    });

    const videoIds = sections.flatMap(s => s.videos.map(v => v.id));

    const progressList = await VideoProgress.findAll({
      where: { user_id, video_id: videoIds }
    });

    res.json(progressList);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
