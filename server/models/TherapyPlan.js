const mongoose = require('mongoose');

const therapyPlanSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Clinician
    goals: [{
        description: { type: String, required: true },
        category: { type: String, enum: ['Speech', 'Motor', 'Social', 'Cognitive'], required: true },
        targetDate: Date,
        status: { type: String, enum: ['Not Started', 'In Progress', 'Completed'], default: 'Not Started' }
    }],
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('TherapyPlan', therapyPlanSchema);