// server/routes/patients.js
const express = require('express');
const router = express.Router();

// This is a placeholder for future patient-related routes like:
// GET /api/patients (get all patients for a clinician)
// POST /api/patients (create a new patient profile)
// GET /api/patients/:id (get a single patient's details)

// For now, we'll just add a simple test route.
router.get('/', (req, res) => {
  res.send('Patients Route is Working');
});

module.exports = router;