
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    address: String,
    experience: String,
    password: String,
    role: String
});

module.exports = mongoose.model("User", userSchema);
