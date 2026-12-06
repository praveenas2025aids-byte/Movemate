
const Driver = require("../models/driver");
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

module.exports = {
    registerDriver,
    getDriverProfile
};
