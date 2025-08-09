const express = require('express');
const Registration = require('../models/Registration');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Student registers for an event
router.post('/', authMiddleware(['student']), async (req, res) => {
    try {
        const { eventId, studentName, phoneNumber, class: studentClass, email } = req.body;
        const registration = new Registration({
            eventId,
            studentName,
            phoneNumber,
            class: studentClass,
            email
        });
        await registration.save();
        res.json({ message: 'Registration successful' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Teacher gets all registrations for an event
router.get('/:eventId', authMiddleware(['teacher']), async (req, res) => {
    try {
        const registrations = await Registration.find({ eventId: req.params.eventId });
        res.json(registrations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
