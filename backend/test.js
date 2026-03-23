require('dotenv').config();
const sequelize = require('./src/config/db'); // adjust if needed

sequelize.authenticate()
  .then(() => console.log("✅ DB CONNECTED"))
  .catch(err => console.error("❌ ERROR:", err));