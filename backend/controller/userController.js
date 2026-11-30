
const User = require("../models/user");


const loginCustomer = async (req, res) => {
    try {
        const { phone, password } = req.body;

        if (!phone || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields must be filled"
            });
        }

        const existinguser = await User.findOne({ phone });

        if (!existinguser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (existinguser.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        if (existinguser.role !== "customer") {
            return res.status(403).json({
                success: false,
                message: "This account is not a customer account"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer login successful",
            data: existinguser
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Customer login failed",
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
