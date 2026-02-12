const mongoose = require('mongoose')

const leadModel = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"]
    },
    phone: {
        type: Number
    },
    company: {
        type: String
    }, message: {
        type: String
    }, source: {
        type: String,
        enum: ["Website", "Instagram", "Referral", "Other"],
    },
}, {
    timestamps: true
})
module.exports = new mongoose.model('Lead',leadModel)