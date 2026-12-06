const express = require("express");
const router = express.Router();

const {
    registerDriver,
    getDriverProfile
} = require("../controller/driverController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerDriver);

router.get("/profile", authmiddleware, authorizedrole("driver"), getDriverProfile);

module.exports = router;