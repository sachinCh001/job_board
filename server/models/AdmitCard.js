const mongoose = require('mongoose');

const admitCardSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    exam: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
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

module.exports = mongoose.model('AdmitCard', admitCardSchema);