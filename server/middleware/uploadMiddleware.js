// server/middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// Set up storage engine
const storage = multer.diskStorage({
  // Specify the destination folder for uploaded files
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // The 'uploads' folder must exist
  },
  // Specify the filename for uploaded files
  filename: function (req, file, cb) {
    // Create a unique filename to avoid overwrites
    cb(null, 'video-' + Date.now() + path.extname(file.originalname));
  },
});

// File filter to check for video files
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('video/')) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Not a video! Please upload a video file.'), false); // Reject the file
  }
};

// Initialize multer with the storage engine and file filter
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // Limit file size to 50MB
  },
  fileFilter: fileFilter,
});

module.exports = upload;