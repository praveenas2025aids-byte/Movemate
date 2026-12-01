
const express = require("express");
const router = express.Router();

const { registerCustomer, registerDriver, loginCustomer, loginDriver } = require("../controller/userController");

router.post("/customer/register", registerCustomer);
router.post("/driver/register", registerDriver);


module.exports = router;
