
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

const {
    submitFeedback,
    updateFeedback,
    getDriverReviews,
    getMyFeedback
} = require("../controller/feedbackController");

// Customer submits feedback
router.post(
    "/submit/:requestId",
    authmiddleware,
    authorizedrole("customer"),
    submitFeedback
);

// Customer updates feedback
router.put(
    "/update/:requestId",
    authmiddleware,
    authorizedrole("customer"),
    updateFeedback
);

// Driver views their reviews
router.get(
    "/driver-reviews",
    authmiddleware,
    authorizedrole("driver"),
    getDriverReviews
);

router.get(
    "/my-feedback/:requestId",
    authmiddleware,
    authorizedrole("customer"),
    getMyFeedback
);
module.exports = router;
