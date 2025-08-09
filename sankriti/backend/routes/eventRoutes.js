const express = require('express');
const Event = require('../models/Event');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get all events (public)
router.get('/', async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new event (Teacher only)
router.post('/', authMiddleware(['teacher']), async (req, res) => {
    try {
        const { title, details, imageUrl, contactNumber, club } = req.body;
        const event = new Event({ title, details, imageUrl, contactNumber, club });
        await event.save();
        res.json({ message: 'Event created successfully', event });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update event (Teacher only)
router.put('/:id', authMiddleware(['teacher']), async (req, res) => {
    try {
        const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedEvent);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete event (Teacher only)
router.delete('/:id', authMiddleware(['teacher']), async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
