// server/routes/therapyPlans.js
const express = require('express');
const router = express.Router();

// This is a placeholder for future therapy plan-related routes like:
// POST /api/therapy-plans (create a new therapy plan for a patient)
// GET /api/therapy-plans/:patientId (get the therapy plan for a specific patient)
// PUT /api/therapy-plans/:id (update an existing therapy plan)

// For now, we'll just add a simple test route.
router.get('/', (req, res) => {
  res.send('Therapy Plans Route is Working');
});

module.exports = router;