
const Customer = require("../models/customer");
const Driver = require("../models/driver");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const login = async (req, res, next) => {
    try {
        const { phone, password } = req.body;

        let user = await Customer.findOne({ phone });
        let role = "customer";

        if (!user) {
            user = await Driver.findOne({ phone });
            role = "driver";
        }

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(password, user.password);

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                role: role
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { login };
