
const Driver = require("../models/driver");
const { GetObjectCommand, PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const bcrypt = require("bcrypt");
const Customer = require("../models/customer");

const registerDriver = async (req, res, next) => {
    try {
        const { name, phone, experience, password } = req.body;

        const existingdriver = await Driver.findOne({ phone });
        const existingcustomer = await Customer.findOne({ phone });

        if (existingdriver || existingcustomer) {
        return res.status(409).json({
        success: false,
        message: "Phone number already registered",
        data: phone
    });
}

        const hasedpassword = await bcrypt.hash(password, 10);

        const data = new Driver({
            name,
            phone,
            experience,
            password: hasedpassword
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Driver registered successfully",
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

const uploadDriverProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const fileExtension = req.file.mimetype.split("/")[1];

        const fileName = `driver-profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const updateddriver = await Driver.findByIdAndUpdate(
            req.user.id,
            {
                profilePhotoKey: fileName
            },
            {
                new: true
            }
        ).select("-password");

        if (!updateddriver) {
            return res.status(404).json({
                success: false,
                message: "Driver not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Driver profile photo uploaded successfully",
            imageKey: fileName
        });

    } catch (error) {
        console.error("Driver profile photo upload error:", error);
        next(error);
    }
};

const getDriverProfilePhoto = async (req, res) => {
    try {
        const driver = await Driver.findById(req.user.id);

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: "Driver not found"
            });
        }

        if (!driver.profilePhotoKey) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: driver.profilePhotoKey
        });

        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });

        return res.status(200).json({
            success: true,
            message: "Driver profile photo retrieved successfully",
            imageUrl
        });

    } catch (error) {
        console.error("Driver profile photo retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve driver profile photo"
        });
    }
};
module.exports = {
    registerDriver,
    getDriverProfile,getDriverProfilePhoto,uploadDriverProfilePhoto
};
