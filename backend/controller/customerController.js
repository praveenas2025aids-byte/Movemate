
const Customer = require("../models/customer");
const Driver = require("../models/driver");
const bcrypt = require("bcrypt");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const registerCustomer = async (req, res, next) => {
    try {
        const { name, phone, email, address, password } = req.body;

        const existingcustomer = await Customer.findOne({ phone });
        const existingdriver = await Driver.findOne({ phone });

        if (existingcustomer || existingdriver) {
        return res.status(409).json({
        success: false,
        message: "Phone number already registered",
        data: phone
    });
}

        const hasedpassword = await bcrypt.hash(password, 10);

        const data = new Customer({
            name,
            phone,
            email,
            address,
            password: hasedpassword
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Customer registered successfully",
            data: data
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(409).json({
                success: false,
                message: "Validation Error",
                data: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Phone number already exists"
            });
        }

        next(error);
    }
};

const getDrivers = async (req, res) => {
    try {
        const drivers = await Driver.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Driver data fetched successfully",
            data: drivers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Driver data not fetched",
            data: error.message
        });
    }
};



const getCustomerProfile = async (req, res) => {
    try {
        const customerdata = await Customer.findById(req.user.id).select("-password");

        res.status(200).json({
            success: true,
            message: "Customer data fetched successfully",
            data: customerdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getDriverProfile = async (req, res) => {
    try {
        const driverdata = await Driver.findById(req.user.id).select("-password");

        res.status(200).json({
            success: true,
            message: "Driver data fetched successfully",
            data: driverdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateDriverProfile = async (req, res, next) => {
    try {
        const { id, name, phone, experience } = req.body;

        const update = {};

        if (id === undefined) {
            return res.status(400).json({
                success: false,
                message: "Need id to update"
            });
        }

        if (name !== undefined) update.name = name;
        if (phone !== undefined) update.phone = phone;
        if (experience !== undefined) update.experience = experience;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid data"
            });
        }

        const updateddriver = await Driver.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateddriver) {
            return res.status(404).json({
                success: false,
                message: "Driver not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Driver data updated successfully",
            data: updateddriver
        });

    }
    catch (error) {
        next(error);
    }
};


const uploadProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const fileExtension = req.file.mimetype.split("/")[1];

        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const updatedcustomer = await Customer.findByIdAndUpdate(
            req.user.id,
            {
                profilePhotoKey: fileName
            },
            {
                new: true
            }
        ).select("-password");

        if (!updatedcustomer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: fileName
        });

    } catch (error) {
        console.error("Profile photo upload error:", error);
        next(error);
    }
};


const getProfilePhoto = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        if (!customer.profilePhotoKey) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: customer.profilePhotoKey
        });

        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });

        return res.status(200).json({
            success: true,
            message: "Profile photo retrieved successfully",
            imageUrl
        });

    } catch (error) {
        console.error("Profile photo retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve profile photo"
        });
    }
};

module.exports = {
    registerCustomer,
    getDrivers,
    getCustomerProfile,
    updateDriverProfile,
    uploadProfilePhoto,
    getProfilePhoto
};
