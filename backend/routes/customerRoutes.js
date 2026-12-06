const express = require("express");
const router = express.Router();

const {
    registerCustomer,
    getDrivers,
    getDriverById,
    getCustomerProfile
} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerCustomer);

router.get("/drivers", authmiddleware, authorizedrole("customer"), getDrivers);

router.get("/driverdetails", authmiddleware, authorizedrole("customer"), getDriverById);

router.get("/profile", authmiddleware, authorizedrole("customer"), getCustomerProfile);

module.exports = router;