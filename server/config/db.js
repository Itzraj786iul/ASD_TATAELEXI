// server/config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // The connect method takes your MongoDB connection string from the .env file
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    // This message will show up in your terminal when the connection is successful
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If there's an error, it will be printed and the server will stop
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// We export the function so we can use it in server.js
module.exports = connectDB;