// scripts/sync-db.js
const path = require('path');
require('dotenv').config();
const db = require(path.resolve(__dirname, '..', 'src', 'models'));

async function main() {
  try {
    await db.sequelize.sync({ alter: true });
    console.log('All models were synchronized successfully.');
    await db.sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('Failed to sync models:', err);
    process.exit(1);
  }
}

main();