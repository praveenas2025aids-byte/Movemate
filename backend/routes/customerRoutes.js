const express = require("express");
const router = express.Router();

const {
    registerCustomer,
    loginCustomer,
    getDrivers
} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerCustomer);
router.post("/login", loginCustomer);

router.get("/drivers", authmiddleware, authorizedrole("customer"), getDrivers);

module.exports = router;