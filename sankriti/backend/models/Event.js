const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    details: { type: String, required: true },
    imageUrl: String,
    contactNumber: String,
    club: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
