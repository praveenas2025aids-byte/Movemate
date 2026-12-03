
const Customer = require("../models/customer")
const bcrypt = require("bcrypt")
const Driver = require("../models/driver");
const jwt =require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const registerCustomer = async (req, res) => {
    try {
        const { name, phone, email, address, password } = req.body;

        const existinguser = await Customer.findOne({ phone });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Customer Already Exist",
                data: phone
            })
        }

        const hasedpassword = await bcrypt.hash(password, 10);

        const data = new Customer({
            name,
            phone,
            email,
            address,
            password: hasedpassword
        })

        await data.save();

        res.status(200).json({
            success: true,
            message: "Customer registered successfully",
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



const loginCustomer = async (req, res) => {
    try {
        const { phone, password } = req.body;

        const customer = await Customer.findOne({ phone });

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "No Customer Exists"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            customer.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        const token = jwt.sign(
            { id: customer._id, role: "customer" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Customer Login Successful",
            token: token,
            user: {
                id: customer._id,
                name: customer.name,
                phone: customer.phone,
                email: customer.email,
                address: customer.address
            }
        });

    } catch(error){
        next(error)
    }
}


const getDrivers = async (req, res) => {
    try {
        const drivers = await Driver.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Driver data fetched successfully",
            data: drivers
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Driver data not fetched",
            data: error.message
        })
    }
}


const getDriverById = async (req, res) => {
    try {
        const  id  = req.body;

        const driverdata = await Driver.findById(id).select("-password");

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
module.exports = { registerCustomer, loginCustomer , getDrivers, getDriverById, getCustomerProfile};
