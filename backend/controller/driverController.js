
const Driver = require("../models/driver")
const bcrypt = require("bcrypt")
const jwt =require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const registerDriver = async (req, res) => {
    try {
        const { name, phone, experience, password } = req.body;

        const existinguser = await Driver.findOne({ phone });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Driver Already Exist",
                data: phone
            })
        }

        const hasedpassword = await bcrypt.hash(password, 10);

        const data = new Driver({
            name,
            phone,
            experience,
            password: hasedpassword
        })

        await data.save();

        res.status(200).json({
            success: true,
            message: "Driver registered successfully",
            data: data
        })

    } catch (error) {

        if (error.name === "ValidationError") {
            return res.status(409).json({
                success: false,
                message: "Validation Error",
                data: error.message
            })
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Phone number already exists"
            })
        }

       next(error);
    }
}


const loginDriver = async (req, res) => {
    try {
        const { phone, password } = req.body;

        const driver = await Driver.findOne({ phone });

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: "No Driver Exists"
            })
        }

        const validpassword = await bcrypt.compare(
            password,
            driver.password
        )

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            })
        }

        res.status(200).json({
            success: true,
            message: "Driver Login Successful",
            user: {
                id: driver._id,
                name: driver.name,
                phone: driver.phone,
                experience: driver.experience
            }
        })

    } catch(error){
        next(error)
    }
}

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

module.exports = { registerDriver, loginDriver,getDriverProfile };
