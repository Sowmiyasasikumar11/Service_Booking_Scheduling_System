// Routes Layer - API Endpoints
const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// CREATE - Add new booking
router.post('/bookings', async (req, res) => {
    try {
        const { name, phone, service, date, time } = req.body;
        
        // Check if slot is available
        const existing = await Booking.findOne({ date, time });
        if (existing) {
            return res.status(400).json({ success: false, message: 'Slot already booked' });
        }

        const booking = new Booking({ name, phone, service, date, time });
        await booking.save();
        res.status(201).json({ success: true, data: booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// READ - Get all bookings
router.get('/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ date: 1, time: 1 });
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// READ - Get bookings by date
router.get('/bookings/date/:date', async (req, res) => {
    try {
        const bookings = await Booking.find({ date: req.params.date }).sort({ time: 1 });
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// READ - Get future bookings
router.get('/bookings/future', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const bookings = await Booking.find({ date: { $gte: today } }).sort({ date: 1, time: 1 });
        res.json({ success: true, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// UPDATE - Update booking
router.put('/bookings/:id', async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        res.json({ success: true, data: booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Delete booking
router.delete('/bookings/:id', async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        res.json({ success: true, message: 'Booking deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Clean old bookings
router.delete('/bookings/cleanup/old', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const result = await Booking.deleteMany({ date: { $lt: today } });
        res.json({ success: true, message: `${result.deletedCount} old bookings deleted` });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
