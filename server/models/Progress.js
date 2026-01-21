const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    therapyPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'TherapyPlan', required: true },
    sessionDate: { type: Date, required: true },
    therapist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    notes: String,
    // We can add metrics like goalProgress, ratings, etc. later
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);