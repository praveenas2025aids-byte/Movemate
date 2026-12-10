
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

const errormiddleware = require("./middleware/errorhandlingmiddleware");
const quotationRoutes = require("./routes/quotationRoutes");
const customerRoutes = require("./routes/customerRoutes");
const driverRoutes = require("./routes/driverRoutes");
const authRoutes = require("./routes/authRoutes");
const requestRoutes = require("./routes/requestRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");





const limiter = require("./middleware/ratelimitmiddleware");

connectDB();

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://movemate-k6jq.vercel.app"
];

const corsOptions = {
    origin: function(origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(limiter);

app.use("/api/customer", customerRoutes);
app.use("/api/driver", driverRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/request", requestRoutes);
app.use("/api/quotation", quotationRoutes);
app.use("/api/feedback", feedbackRoutes);



app.use(errormiddleware);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
