import { Link, Outlet } from "react-router-dom";

function DriverLayout() {
    return (
        <div>
            <nav>
                <Link to={"/driver/dashboard"}>Driver Dashboard</Link>
                <Link to={"/driver/availablerequests"}>Available Requests</Link>
                <Link to={"/driver/myrequests"}>My Requests</Link>
                <Link to={"/driver/submitquotation"}>Submit Quotation</Link>
                <Link to={"/driver/myquotations"}>My Quotations</Link>
                <Link to={"/driver/profile"}>My Profile</Link>
                <Link to={"/driver/reviews"}>Driver Reviews</Link>
                <Link to={"/driver/tripstatus"}>Trip Status</Link>
            </nav>
            <Outlet />
        </div>
    );
}

export default DriverLayout;