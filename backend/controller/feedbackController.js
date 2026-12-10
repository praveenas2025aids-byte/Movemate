
const Feedback = require("../models/feedback");
const Request = require("../models/requests");
const Quotation = require("../models/quotations");

// Customer submits feedback
const submitFeedback = async (req, res) => {
    try {
        const { rating, feedback } = req.body;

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

        if (request.status !== "Completed") {
            return res.status(400).json({
                success: false,
                message: "Feedback can be submitted only after trip completion"
            });
        }

        const quotation = await Quotation.findOne({
            request: request._id,
            status: "Accepted"
        });

        if (!quotation) {
            return res.status(404).json({
                success: false,
                message: "Accepted driver not found"
            });
        }

        const existingFeedback = await Feedback.findOne({
            request: request._id
        });

        if (existingFeedback) {
            return res.status(400).json({
                success: false,
                message: "Feedback already submitted. You can update it."
            });
        }

        if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        if (!feedback || !feedback.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your feedback"
            });
        }

        const newFeedback = await Feedback.create({
            request: request._id,
            customer: req.user.id,
            driver: quotation.driver,
            rating: Number(rating),
            feedback: feedback.trim()
        });

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            feedback: newFeedback
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Feedback already submitted for this trip"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Customer updates feedback
const updateFeedback = async (req, res) => {
    try {
        const { rating, feedback } = req.body;

        const existingFeedback = await Feedback.findOne({
            request: req.params.requestId,
            customer: req.user.id
        });

        if (!existingFeedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found"
            });
        }

        if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        if (!feedback || !feedback.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your feedback"
            });
        }

        existingFeedback.rating = Number(rating);
        existingFeedback.feedback = feedback.trim();

        await existingFeedback.save();

        res.status(200).json({
            success: true,
            message: "Feedback updated successfully",
            feedback: existingFeedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Driver views their reviews
const getDriverReviews = async (req, res) => {
    try {
        const reviews = await Feedback.find({
            driver: req.user.id
        })
        .populate("customer", "name")
        .populate("request", "goodsType from to date")
        .sort({ _id: -1 });

        const totalReviews = reviews.length;

        let averageRating = 0;

        if (totalReviews > 0) {
            const totalRating = reviews.reduce(
                (sum, review) => sum + review.rating,
                0
            );

            averageRating = (totalRating / totalReviews).toFixed(1);
        }

        res.status(200).json({
            success: true,
            totalReviews,
            averageRating: Number(averageRating),
            reviews
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getMyFeedback = async (req, res) => {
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

        const feedback = await Feedback.findOne({
            request: request._id,
            customer: req.user.id
        });

        res.status(200).json({
            success: true,
            feedback
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    submitFeedback,
    updateFeedback,
    getDriverReviews,
    getMyFeedback
};
