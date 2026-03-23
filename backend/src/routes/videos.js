const express = require('express');
const { Video, VideoProgress } = require('../models');
const { authenticate } = require('../middlewares/authMiddleware');

const router = express.Router();

// Get specific video
router.get('/:id', authenticate, async (req, res) => {
  try {
    const videoId = req.params.id;
    const userId = req.user.id;

    const video = await Video.findByPk(videoId);
    if (!video) return res.status(404).json({ error: 'Video not found' });

    // Enforce lock logic: if previous_video_id exists, check if user completed it
    if (video.previous_video_id) {
      const prevProgress = await VideoProgress.findOne({
        where: { user_id: userId, video_id: video.previous_video_id }
      });
      if (!prevProgress || !prevProgress.completed) {
        return res.status(403).json({ error: 'Locked. You must complete the previous video first.' });
      }
    }

    // Get current progress or create
    let [progress] = await VideoProgress.findOrCreate({
      where: { user_id: userId, video_id: videoId },
      defaults: { position: 0, completed: false }
    });

    res.json({ video, progress });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get first video of a subject
router.get('/first/:subjectId', authenticate, async (req, res) => {
  try {
    const { Subject, Section } = require('../models');
    
    // Find first section, then first video
    const subject = await Subject.findByPk(req.params.subjectId, {
      include: [
        {
          model: Section,
          as: 'sections',
          order: [['order_index', 'ASC']],
          limit: 1,
          include: [
            {
              model: Video,
              as: 'videos',
              order: [['order_index', 'ASC']],
              limit: 1
            }
          ]
        }
      ]
    });

    if (!subject || !subject.sections.length || !subject.sections[0].videos.length) {
      return res.status(404).json({ error: 'No videos found in this subject' });
    }

    const firstVideo = subject.sections[0].videos[0];
    res.json(firstVideo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
