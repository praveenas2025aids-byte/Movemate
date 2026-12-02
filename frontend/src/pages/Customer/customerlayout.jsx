import { Link, Outlet } from "react-router-dom";

function CustomerLayout() {
    return (
        <div>
            <nav>
                <Link to={"/customer/dashboard"}>Customer Dashboard</Link>
                <Link to={"/customer/createrequests"}>Create Requests</Link>
                <Link to={"/customer/myrequests"}>My Requests</Link>
                <Link to={"/customer/viewquotations"}>View Quotations</Link>
                <Link to={"/customer/profile"}>My Profile</Link>
                <Link to={"/customer/givefeedback"}>Give Feedback</Link>
                <Link to={"/customer/driverdetails"}>Driver Details</Link>
            </nav>
            <Outlet />
        </div>
    );
}

export default CustomerLayout;