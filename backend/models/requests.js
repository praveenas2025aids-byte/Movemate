
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },
    goodsType: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    pickupTime: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Accepted", "In Progress", "Completed", "Cancelled"],
        default: "Pending"
    },
    hasQuotation: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Request", requestSchema);
