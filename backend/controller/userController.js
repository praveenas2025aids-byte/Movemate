
const User = require("../models/user");

const registerCustomer = async (req, res) => {
    try {
        const { name, phone, email, address, password } = req.body;

        if (!name || !phone || !email || !address || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields must be filled"
            });
        }

        const existinguser = await User.findOne({ phone });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Mobile number already exists",
                data: phone
            });
        }

        const data = new User({
            name,
            phone,
            email,
            address,
            password,
            role: "customer"
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Customer registered successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Customer registration failed",
            data: error
        });
    }
};


const registerDriver = async (req, res) => {
    try {
        const { name, phone, experience, password } = req.body;

        if (!name || !phone || !experience || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields must be filled"
            });
        }

        const existinguser = await User.findOne({ phone });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Mobile number already exists",
                data: phone
            });
        }

        const data = new User({
            name,
            phone,
            experience,
            password,
            role: "driver"
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Driver registered successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Driver registration failed",
            data: error
        });
    }
};

module.exports = { registerCustomer, registerDriver };
