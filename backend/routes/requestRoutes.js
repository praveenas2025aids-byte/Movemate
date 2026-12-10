
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

const {
    createRequest,
    getMyRequests,
    updateRequest,
    deleteRequest,
    getAvailableRequests,
    getMyTrips,
    updateTripStatus
} = require("../controller/requestController");

router.post("/create", authmiddleware, authorizedrole("customer"), createRequest);

router.get("/myrequests", authmiddleware, authorizedrole("customer"), getMyRequests);

router.put("/update/:id", authmiddleware, authorizedrole("customer"), updateRequest);

router.get("/available-requests", authmiddleware, authorizedrole("driver"), getAvailableRequests);

router.delete("/delete/:id", authmiddleware, authorizedrole("customer"), deleteRequest);

// Driver views accepted trips
router.get(
    "/my-trips",
    authmiddleware,
    authorizedrole("driver"),
    getMyTrips
);

// Driver updates trip status
router.put(
    "/trip-status/:id",
    authmiddleware,
    authorizedrole("driver"),
    updateTripStatus
);
module.exports = router;
