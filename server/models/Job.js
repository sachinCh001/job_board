const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    posts: {
        type: String,
        required: true
    },
    lastDate: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    eligibility: {
        type: String,
        required: true
    },
    ageLimit: {
        type: String
    },
    applicationFee: {
        type: String
    },
    importantDates: [{
        label: String,
        date: String
    }],
    howToApply: {
        type: String,
        required: true
    },
    officialLink: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'pending', 'expired'],
        default: 'active'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', jobSchema);