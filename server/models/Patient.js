const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    assignedClinician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    assignedTherapist: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    parents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    // Add other relevant fields like gender, etc.
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);