const express = require("express");
const router = express.Router();

const { registerDriver, loginDriver, getDriverProfile } = require("../controller/driverController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerDriver);
router.post("/login", loginDriver);

router.get("/profile", authmiddleware, authorizedrole("driver"), getDriverProfile);

module.exports = router;