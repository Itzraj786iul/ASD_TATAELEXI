// server/routes/progress.js
const express = require('express');
const router = express.Router();

// This is a placeholder for future progress tracking routes like:
// POST /api/progress (log a new therapy session)
// GET /api/progress/:patientId (get all progress entries for a patient)

// For now, we'll just add a simple test route.
router.get('/', (req, res) => {
  res.send('Progress Route is Working');
});

module.exports = router;