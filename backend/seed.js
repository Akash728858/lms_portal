const bcrypt = require('bcrypt');
const { sequelize, User, Subject, Section, Video } = require('./src/models');

async function run() {
  // 🔥 FIX: disable FK checks
  await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');

  await sequelize.sync({ force: true });

  // 🔥 re-enable FK checks
  await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

  console.log('Database synced forcefully');

  const salt = await bcrypt.genSalt(10);
  const password_hash = await bcrypt.hash('password123', salt);
  
  const user = await User.create({ email: 'test@example.com', password_hash });
  console.log('Created user test@example.com / password123');

  const math = await Subject.create({ title: 'Mathematics', description: 'Advanced math course' });
  const science = await Subject.create({ title: 'Science', description: 'Basic science course' });

  const mSec1 = await Section.create({ subject_id: math.id, title: 'Algebra', order_index: 1 });
  const mSec2 = await Section.create({ subject_id: math.id, title: 'Calculus', order_index: 2 });

  const v1 = await Video.create({
    section_id: mSec1.id,
    title: 'Intro to Algebra',
    youtube_id: 'dQw4w9WgXcQ',
    order_index: 1,
    duration: 212
  });

  const v2 = await Video.create({
    section_id: mSec1.id,
    title: 'Solving Equations',
    youtube_id: 'tPEE9ZwTmy0',
    order_index: 2,
    duration: 300,
    previous_video_id: v1.id
  });

  const v3 = await Video.create({
    section_id: mSec2.id,
    title: 'Limits and Continuity',
    youtube_id: 'jGtiEkiO4iA',
    order_index: 1,
    duration: 400,
    previous_video_id: v2.id
  });
  
  v1.next_video_id = v2.id;
  await v1.save();

  v2.next_video_id = v3.id;
  await v2.save();

  console.log('Inserted test data.');
  process.exit();
}

run();