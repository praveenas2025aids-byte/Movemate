const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadmiddleware");
const {
    registerDriver,
    getDriverProfile,uploadDriverProfilePhoto,getDriverProfilePhoto
} = require("../controller/driverController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.post("/register", registerDriver);

router.get("/profile", authmiddleware, authorizedrole("driver"), getDriverProfile);

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadDriverProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getDriverProfilePhoto
);
module.exports = router;