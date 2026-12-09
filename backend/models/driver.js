
const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be 3 characters"]
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        minlength: [10, "Phone number must be 10 digits"],
        maxlength: [10, "Phone number must be 10 digits"]
    },
    experience: {
        type: Number,
        required: true,
        min: [0, "Experience cannot be negative"]
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must be 8 characters"]
    },profilePhotoKey: {
    type: String,
    default: null
}
})

module.exports = mongoose.model("Driver", driverSchema);
