
const Request = require("../models/requests");
const Quotation = require("../models/quotations");

// Create Goods Request
const createRequest = async (req, res) => {
    try {
        const {
            goodsType,
            description,
            from,
            to,
            date,
            pickupTime,
            vehicleType
        } = req.body;

        const request = await Request.create({
            customer: req.user.id,
            goodsType,
            description,
            from,
            to,
            date,
            pickupTime,
            vehicleType
        });

        res.status(201).json({
            success: true,
            message: "Goods request created successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// View My Requests
const getMyRequests = async (req, res) => {
    try {
        const requests = await Request.find({
            customer: req.user.id
        });

        res.status(200).json({
            success: true,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Goods Request
const updateRequest = async (req, res) => {
    try {
        const {
            goodsType,
            description,
            from,
            to,
            date,
            pickupTime,
            vehicleType
        } = req.body;

        const request = await Request.findOne({
            _id: req.params.id,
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
                message: "You cannot edit this request"
            });
        }

        const existingQuotation = await Quotation.exists({
            request: request._id
        });

        if (request.hasQuotation || existingQuotation) {
            return res.status(400).json({
                success: false,
                message: "You cannot edit this request because a driver has submitted a quotation"
            });
        }

        request.goodsType = goodsType;
        request.description = description;
        request.from = from;
        request.to = to;
        request.date = date;
        request.pickupTime = pickupTime;
        request.vehicleType = vehicleType;

        await request.save();

        res.status(200).json({
            success: true,
            message: "Request updated successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Goods Request
const deleteRequest = async (req, res) => {
    try {
        const request = await Request.findOne({
            _id: req.params.id,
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
                message: "You cannot delete this request"
            });
        }

        const existingQuotation = await Quotation.exists({
            request: request._id
        });

        if (request.hasQuotation || existingQuotation) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete this request because a driver has submitted a quotation"
            });
        }

        await Request.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Request deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// View All Available Requests for Drivers
const getAvailableRequests = async (req, res) => {
    try {
        const requests = await Request.find({
            status: "Pending"
        }).populate("customer", "name phone");

        res.status(200).json({
            success: true,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Driver's Accepted Trips
const getMyTrips = async (req, res) => {
    try {
        const quotations = await Quotation.find({
            driver: req.user.id,
            status: "Accepted"
        }).populate({
            path: "request",
            populate: {
                path: "customer",
                select: "name phone"
            }
        });

        res.status(200).json({
            success: true,
            trips: quotations.filter(
                (quotation) => quotation.request
            )
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Trip Status - Driver
const updateTripStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const quotation = await Quotation.findOne({
            request: req.params.id,
            driver: req.user.id,
            status: "Accepted"
        });

        if (!quotation) {
            return res.status(404).json({
                success: false,
                message: "Accepted trip not found"
            });
        }

        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (
            request.status === "Accepted" &&
            status === "In Progress"
        ) {
            request.status = "In Progress";
        }
        else if (
            request.status === "In Progress" &&
            status === "Completed"
        ) {
            request.status = "Completed";
        }
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid trip status update"
            });
        }

        await request.save();

        res.status(200).json({
            success: true,
            message: "Trip status updated successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createRequest,
    getMyRequests,
    updateRequest,
    deleteRequest,
    getAvailableRequests,
    getMyTrips,
    updateTripStatus
};
