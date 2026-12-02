const jwt = require("jsonwebtoken");
const Customer = require("../models/customer");

const authmiddleware = async (req, res, next) => {
    try {

        
        const authheader = req.headers.authorization;

        
        if (!authheader || !authheader.startsWith("Bearer")) {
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

        const user = await Customer.findById(decoded.id).select("_id");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Customer account not found"
            });
        }

        req.user = {
            id: user._id,
            role: "customer"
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