const mongoose = require('mongoose');

const screeningSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Parent or Clinician
    videoUrl: { type: String }, // Path to uploaded video
    questionnaireResponses: {
        // Example: { q1: 'often', q2: 'sometimes', ... }
        type: Map,
        of: String
    },
    aiAnalysisResults: {
        // Mock AI results for now
        riskScore: { type: Number, min: 0, max: 100 },
        keyMarkers: [String], // e.g., ['Reduced eye contact', 'Atypical gestures']
        confidence: { type: Number, min: 0, max: 1 }
    },
    status: {
        type: String,
        enum: ['pending', 'processed', 'reviewed'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Screening', screeningSchema);