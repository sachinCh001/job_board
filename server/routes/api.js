const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Result = require('../models/Result');
const AdmitCard = require('../models/AdmitCard');
const BoardResult = require('../models/BoardResult');

// Get all jobs
router.get('/jobs', async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get featured jobs
router.get('/jobs/featured', async (req, res) => {
    try {
        const jobs = await Job.find({ status: 'active' }).sort({ createdAt: -1 }).limit(10);
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get job by ID
router.get('/jobs/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create new job
router.post('/jobs', async (req, res) => {
    const job = new Job({
        title: req.body.title,
        posts: req.body.posts,
        lastDate: req.body.lastDate,
        description: req.body.description,
        eligibility: req.body.eligibility,
        ageLimit: req.body.ageLimit,
        applicationFee: req.body.applicationFee,
        importantDates: req.body.importantDates,
        howToApply: req.body.howToApply,
        officialLink: req.body.officialLink,
        status: req.body.status || 'active'
    });

    try {
        const newJob = await job.save();
        res.status(201).json(newJob);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update job
router.put('/jobs/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        Object.assign(job, req.body);
        const updatedJob = await job.save();
        res.json(updatedJob);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete job
router.delete('/jobs/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        await job.remove();
        res.json({ message: 'Job deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all results
router.get('/results', async (req, res) => {
    try {
        const results = await Result.find().sort({ createdAt: -1 });
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all admit cards
router.get('/admit-cards', async (req, res) => {
    try {
        const admitCards = await AdmitCard.find().sort({ createdAt: -1 });
        res.json(admitCards);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all board results
router.get('/board-results', async (req, res) => {
    try {
        const boardResults = await BoardResult.find().sort({ createdAt: -1 });
        res.json(boardResults);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Newsletter subscription
router.post('/subscribe', (req, res) => {
    const { email } = req.body;
    
    // In a real app, you would save this to a database and integrate with an email service
    console.log(`New subscription: ${email}`);
    
    res.status(200).json({ message: 'Subscription successful' });
});

module.exports = router;