// Authentication Routes
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register new user
router.post('/register', async (req, res) => {
    try {
        const { username, password, role, name, phone } = req.body;
        
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Username already exists' });
        }

        const user = new User({ username, password, role, name, phone });
        await user.save();
        
        res.status(201).json({ 
            success: true, 
            data: { id: user._id, username: user.username, role: user.role, name: user.name }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const user = await User.findOne({ username, password });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({ 
            success: true, 
            data: { id: user._id, username: user.username, role: user.role, name: user.name }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
