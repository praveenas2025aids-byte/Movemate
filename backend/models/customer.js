
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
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
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must be 8 characters"]
    },
    profilePhotoKey: {
    type: String,
    default: null
}
})

module.exports = mongoose.model("Customer", customerSchema);
