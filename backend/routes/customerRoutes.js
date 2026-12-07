const express = require("express");
const router = express.Router();

const {
    registerCustomer,
    getDrivers,
    getCustomerProfile,
    updateDriverProfile
} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerCustomer);

router.get("/drivers", authmiddleware, authorizedrole("customer"), getDrivers);

router.get("/profile", authmiddleware, authorizedrole("customer"), getCustomerProfile);

router.patch("/driverprofile", authmiddleware, authorizedrole("customer"), updateDriverProfile);

module.exports = router;