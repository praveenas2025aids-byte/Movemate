
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import BookingDetails from "./pages/bookingdetails";

import CustomerLayout from "./pages/Customer/customerlayout";
import DriverLayout from "./pages/Driver/driverlayout";

import CustomerRegister from "./pages/Customer/customerregister";
import CustomerLogin from "./pages/Customer/customerlogin";
import CustomerDashboard from "./pages/Customer/customerdashboard";
import CreateRequests from "./pages/Customer/createrequests";
import ViewQuotations from "./pages/Customer/viewquotations";
import GiveFeedback from "./pages/Customer/givefeedback";
import CustomerProfile from "./pages/Customer/customerprofile";
import Driverdetails from "./pages/Customer/driverdetails";

import DriverRegister from "./pages/Driver/driverregister";
import DriverLogin from "./pages/Driver/driverlogin";
import DriverDashboard from "./pages/Driver/driverdashboard";
import AvailableRequests from "./pages/Driver/availablerequests";
import MyRequests from "./pages/Driver/myrequests";
import SubmitQuotation from "./pages/Driver/submitquotation";
import MyQuotations from "./pages/Driver/myquotations";
import DriverProfile from "./pages/Driver/driverprofile";
import DriverReviews from "./pages/Driver/driverreviews";
import TripStatus from "./pages/Driver/tripstatus";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/customerregister" element={<CustomerRegister />} />
                <Route path="/customerlogin" element={<CustomerLogin />} />

                <Route path="/driverregister" element={<DriverRegister />} />
                <Route path="/driverlogin" element={<DriverLogin />} />

                <Route path="/customer" element={<CustomerLayout />}>
                    <Route path="dashboard" element={<CustomerDashboard />} />
                    <Route path="createrequests" element={<CreateRequests />} />
                    <Route path="myrequests" element={<MyRequests />} />
                    <Route path="viewquotations" element={<ViewQuotations />} />
                    <Route path="givefeedback" element={<GiveFeedback />} />
                    <Route path="profile" element={<CustomerProfile />} />
                    <Route path="driverdetails" element={<Driverdetails />} />
                </Route>

                <Route path="/driver" element={<DriverLayout />}>
                    <Route path="dashboard" element={<DriverDashboard />} />
                    <Route path="availablerequests" element={<AvailableRequests />} />
                    <Route path="myrequests" element={<MyRequests />} />
                    <Route path="submitquotation" element={<SubmitQuotation />} />
                    <Route path="myquotations" element={<MyQuotations />} />
                    <Route path="profile" element={<DriverProfile />} />
                    <Route path="reviews" element={<DriverReviews />} />
                    <Route path="tripstatus" element={<TripStatus />} />
                </Route>

                <Route path="/bookingdetails" element={<BookingDetails />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
