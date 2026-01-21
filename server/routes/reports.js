// server/routes/reports.js
const express = require('express');
const router = express.Router();

// This is a placeholder for future report-related routes like:
// GET /api/reports/:patientId (generate a progress report for a patient)
// GET /api/reports/screening/:id (generate a diagnostic support report)

// For now, we'll just add a simple test route.
router.get('/', (req, res) => {
  res.send('Reports Route is Working');
});

module.exports = router;