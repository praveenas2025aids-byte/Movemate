
const Quotation = require("../models/quotations");
const Request = require("../models/requests");
const Feedback = require("../models/feedback");

// Submit Quotation - Driver
const submitQuotation = async (req, res) => {
    try {
        const { vehicleType, vehicleNumber, amount } = req.body;

        const request = await Request.findById(req.params.requestId);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This request is not available"
            });
        }

        if (request.customer.toString() === req.user.id) {
            return res.status(400).json({
                success: false,
                message: "You cannot quote on your own request"
            });
        }

        if (!vehicleType || !vehicleNumber || !amount || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid quotation details"
            });
        }

        const existingQuotation = await Quotation.findOne({
            request: req.params.requestId,
            driver: req.user.id
        });

        if (existingQuotation) {
            return res.status(400).json({
                success: false,
                message: "You have already submitted a quotation"
            });
        }

        const quotation = await Quotation.create({
            request: req.params.requestId,
            driver: req.user.id,
            vehicleType,
            vehicleNumber,
            amount
        });

        // Mark that a driver has submitted a quotation
        request.hasQuotation = true;
        await request.save();

        res.status(201).json({
            success: true,
            message: "Quotation submitted successfully",
            quotation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// View Driver's Quotations
const getMyQuotations = async (req, res) => {
    try {
        const quotations = await Quotation.find({
            driver: req.user.id
        })
            .populate("request")
            .sort({ _id: -1 });

        res.status(200).json({
            success: true,
            quotations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Driver's Quotation
const deleteQuotation = async (req, res) => {
    try {
        const quotation = await Quotation.findOne({
            _id: req.params.id,
            driver: req.user.id
        });

        if (!quotation) {
            return res.status(404).json({
                success: false,
                message: "Quotation not found"
            });
        }

        if (quotation.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "Only pending quotations can be deleted"
            });
        }

        await quotation.deleteOne();

        res.status(200).json({
            success: true,
            message: "Quotation deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Customer Views Quotations with Driver Reviews
const getRequestQuotations = async (req, res) => {
    try {
        const request = await Request.findOne({
            _id: req.params.requestId,
            customer: req.user.id
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        const quotations = await Quotation.find({
            request: req.params.requestId
        })
            .populate("driver", "name phone experience")
            .sort({ _id: -1 });

        const quotationsWithReviews = await Promise.all(
            quotations.map(async (quotation) => {

                if (!quotation.driver) {
                    return {
                        ...quotation.toObject(),
                        reviews: []
                    };
                }

                const reviews = await Feedback.find({
                    driver: quotation.driver._id
                })
                    .populate("customer", "name")
                    .select("rating feedback customer");

                return {
                    ...quotation.toObject(),
                    reviews
                };
            })
        );

        res.status(200).json({
            success: true,
            quotations: quotationsWithReviews
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Customer Accepts Quotation
const acceptQuotation = async (req, res) => {
    try {
        const quotation = await Quotation.findById(req.params.id);

        if (!quotation) {
            return res.status(404).json({
                success: false,
                message: "Quotation not found"
            });
        }

        const request = await Request.findOne({
            _id: quotation.request,
            customer: req.user.id
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This request is already accepted or unavailable"
            });
        }

        if (quotation.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This quotation is not available"
            });
        }

        quotation.status = "Accepted";
        await quotation.save();

        await Quotation.updateMany(
            {
                request: request._id,
                _id: { $ne: quotation._id }
            },
            {
                status: "Rejected"
            }
        );

        request.status = "Accepted";
        await request.save();

        res.status(200).json({
            success: true,
            message: "Quotation accepted successfully",
            quotation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Customer Rejects Quotation
const rejectQuotation = async (req, res) => {
    try {
        const quotation = await Quotation.findById(req.params.id);

        if (!quotation) {
            return res.status(404).json({
                success: false,
                message: "Quotation not found"
            });
        }

        const request = await Request.findOne({
            _id: quotation.request,
            customer: req.user.id
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This request is no longer available"
            });
        }

        if (quotation.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This quotation is already processed"
            });
        }

        quotation.status = "Rejected";
        await quotation.save();

        res.status(200).json({
            success: true,
            message: "Quotation rejected successfully",
            quotation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    submitQuotation,
    getMyQuotations,
    deleteQuotation,
    getRequestQuotations,
    acceptQuotation,
    rejectQuotation
};
