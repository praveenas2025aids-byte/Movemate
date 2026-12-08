const express = require("express");
const router = express.Router();

const {
    registerCustomer,
    getDrivers,
    getCustomerProfile,
    updateDriverProfile,uploadProfilePhoto,getProfilePhoto
} = require("../controller/customerController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");
const upload = require("../middleware/uploadmiddleware");
router.post("/register", registerCustomer);

router.get("/drivers", authmiddleware, authorizedrole("customer"), getDrivers);

router.get("/profile", authmiddleware, authorizedrole("customer"), getCustomerProfile);

router.patch("/driverprofile", authmiddleware, authorizedrole("customer"), updateDriverProfile);


router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);
module.exports = router;