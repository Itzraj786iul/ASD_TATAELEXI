// server/controllers/screeningController.js
const Screening = require('../models/Screening');

// @desc    Submit a new screening
// @route   POST /api/screenings
// @access  Private (only logged-in users can submit)
exports.submitScreening = async (req, res) => {
  try {
    // The 'upload' middleware will have processed the file and added it to req.file
    // The form fields will be in req.body
    const { childName, childAge, eyeContact, responseToName, gestures } = req.body;

    // Check if a video was uploaded
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a video file.' });
    }

    // Create the screening record in the database
    const screening = await Screening.create({
      // For now, we'll associate it with the logged-in user.
      // In a real app, you'd select a patient from a list.
      patient: null, // We will link this to a Patient model later
      submittedBy: req.user._id, // Get user ID from the 'protect' middleware
      videoUrl: `/uploads/${req.file.filename}`, // Store the path to the video
      questionnaireResponses: {
        childName,
        childAge,
        eyeContact,
        responseToName,
        gestures,
      },
      // We will add AI analysis results later
      aiAnalysisResults: {
        riskScore: Math.floor(Math.random() * 101), // Mock risk score for now
        keyMarkers: ['Reduced eye contact', 'Atypical gestures'], // Mock markers
        confidence: 0.85, // Mock confidence
      },
      status: 'processed', // Mock status
    });

    res.status(201).json(screening);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get all screenings for the logged-in user
// @route   GET /api/screenings
// @access  Private
exports.getMyScreenings = async (req, res) => {
  try {
    const screenings = await Screening.find({ submittedBy: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(screenings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};