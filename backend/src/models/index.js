const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

const Subject = sequelize.define('Subject', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT }
});

const Section = sequelize.define('Section', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  order_index: { type: DataTypes.INTEGER, allowNull: false }
});

const Video = sequelize.define('Video', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  youtube_id: { type: DataTypes.STRING, allowNull: false },
  order_index: { type: DataTypes.INTEGER, allowNull: false },
  duration: { type: DataTypes.INTEGER }, // in seconds
  previous_video_id: { type: DataTypes.UUID, allowNull: true },
  next_video_id: { type: DataTypes.UUID, allowNull: true }
});

const Enrollment = sequelize.define('Enrollment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true }
});

const VideoProgress = sequelize.define('VideoProgress', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  position: { type: DataTypes.INTEGER, defaultValue: 0 },
  completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  last_watched_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

const RefreshToken = sequelize.define('RefreshToken', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  token: { type: DataTypes.STRING, allowNull: false, unique: true },
  expires_at: { type: DataTypes.DATE, allowNull: false }
});

// Relationships
Subject.hasMany(Section, { foreignKey: 'subject_id', as: 'sections' });
Section.belongsTo(Subject, { foreignKey: 'subject_id' });

Section.hasMany(Video, { foreignKey: 'section_id', as: 'videos' });
Video.belongsTo(Section, { foreignKey: 'section_id' });

User.belongsToMany(Subject, { through: Enrollment, foreignKey: 'user_id' });
Subject.belongsToMany(User, { through: Enrollment, foreignKey: 'subject_id' });

User.hasMany(VideoProgress, { foreignKey: 'user_id' });
VideoProgress.belongsTo(User, { foreignKey: 'user_id' });

Video.hasMany(VideoProgress, { foreignKey: 'video_id' });
VideoProgress.belongsTo(Video, { foreignKey: 'video_id' });

User.hasMany(RefreshToken, { foreignKey: 'user_id' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
  sequelize,
  User,
  Subject,
  Section,
  Video,
  Enrollment,
  VideoProgress,
  RefreshToken
};
