const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    studentName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    class: { type: String, required: true },
    email: { type: String, required: true }
});

module.exports = mongoose.model('Registration', registrationSchema);
