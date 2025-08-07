const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Result = require('../models/Result');
const AdmitCard = require('../models/AdmitCard');
const BoardResult = require('../models/BoardResult');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Admin login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    
    // In a real app, you would verify credentials against a database
    if (username === 'admin' && password === 'admin123') {
        res.json({ token: 'fake-jwt-token' });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Get dashboard stats
router.get('/stats', auth, async (req, res) => {
    try {
        const jobCount = await Job.countDocuments();
        const resultCount = await Result.countDocuments();
        const admitCardCount = await AdmitCard.countDocuments();
        const boardResultCount = await BoardResult.countDocuments();
        const userCount = await User.countDocuments();
        
        res.json({
            jobs: jobCount,
            results: resultCount,
            admitCards: admitCardCount,
            boardResults: boardResultCount,
            users: userCount,
            pageViews: 45782, // In a real app, this would come from analytics
            revenue: 1240 // In a real app, this would be calculated
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all users
router.get('/users', auth, async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;