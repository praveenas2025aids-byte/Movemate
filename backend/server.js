
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

const errormiddleware = require("./middleware/errorhandlingmiddleware");

const customerRoutes = require("./routes/customerRoutes");
const driverRoutes = require("./routes/driverRoutes");
const authRoutes = require("./routes/authRoutes");
const limiter = require("./middleware/ratelimitmiddleware");


connectDB();

const app = express();

const allowedorigins = [
    "http://localhost:5173","https://movemate-k6jq.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsOptions))

app.use(express.json());
app.use(limiter)
app.use("/api/customer", limiter,customerRoutes);
app.use("/api/driver",limiter, driverRoutes);
app.use("/api/auth",limiter, authRoutes);

app.use(errormiddleware);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
