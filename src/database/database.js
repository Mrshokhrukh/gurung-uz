
const mongoose = require('mongoose');

const DATABASE_URI =
  'mongodb+srv://shokhrukhdot_db_user:shokhrukhdot_db_user-sn2@cluster0.4whwhan.mongodb.net/gurung';

async function connectDatabase() {
  try {
    await mongoose.connect(DATABASE_URI);
    console.log('database connected successfully');
  } catch (error) {
    console.log('something went wront', error);
  }
}

module.exports = { connectDatabase };