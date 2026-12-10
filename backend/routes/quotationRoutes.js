
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

const {
    submitQuotation,
    getMyQuotations,
    deleteQuotation,
    getRequestQuotations,
    acceptQuotation,
    rejectQuotation
} = require("../controller/quotationController");

// Driver routes
router.post(
    "/submit/:requestId",
    authmiddleware,
    authorizedrole("driver"),
    submitQuotation
);

router.get(
    "/myquotations",
    authmiddleware,
    authorizedrole("driver"),
    getMyQuotations
);

router.delete(
    "/delete/:id",
    authmiddleware,
    authorizedrole("driver"),
    deleteQuotation
);

// Customer routes
router.get(
    "/request/:requestId",
    authmiddleware,
    authorizedrole("customer"),
    getRequestQuotations
);

router.put(
    "/accept/:id",
    authmiddleware,
    authorizedrole("customer"),
    acceptQuotation
);

router.put(
    "/reject/:id",
    authmiddleware,
    authorizedrole("customer"),
    rejectQuotation
);

module.exports = router;
