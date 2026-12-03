
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
dotenv.config();
connectDB();
const customerRoutes = require("./routes/customerRoutes");
const driverRoutes = require("./routes/driverRoutes");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/customer", customerRoutes);
app.use("/api/driver", driverRoutes);

app.use(errormiddleware)
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
