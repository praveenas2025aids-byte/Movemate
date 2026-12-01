const express = require("express");
const router = express.Router();

const { registerCustomer, loginCustomer, getDrivers } = require("../controller/customerController");

router.post("/register", registerCustomer);
router.post("/login", loginCustomer);
router.get("/drivers", getDrivers);

module.exports = router;