
const jwt = require("jsonwebtoken");
const Customer = require("../models/customer");
const Driver = require("../models/driver");

const authmiddleware = async (req, res, next) => {
    try {

        //auth header
        const authheader = req.headers.authorization;

        //checking header
        if (!authheader || !authheader.startsWith("Bearer ")) {
            return res.status(400).json({
                success: false,
                message: "Access denied, Token required"
            });
        }

        const token = authheader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        let user;

        if (decoded.role === "customer") {
            user = await Customer.findById(decoded.id).select("_id");
        }
        else if (decoded.role === "driver") {
            user = await Driver.findById(decoded.id).select("_id");
        }
        else {
            return res.status(403).json({
                success: false,
                message: "Invalid user role"
            });
        }

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User account not found"
            });
        }

        req.user = {
            id: user._id,
            role: decoded.role
        };

        next();

    } catch (error) {
        if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid or Expired Token"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
};

module.exports = authmiddleware;
