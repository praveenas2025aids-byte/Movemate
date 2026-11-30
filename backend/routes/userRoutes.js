
const express = require("express");
const router = express.Router();

const { registerCustomer, registerDriver, loginCustomer, loginDriver } = require("../controller/userController");

router.post("/customer/register", registerCustomer);
router.post("/driver/register", registerDriver);

router.post("/customer/login", loginCustomer);
router.post("/driver/login", loginDriver);

module.exports = router;
