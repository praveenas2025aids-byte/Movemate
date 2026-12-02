
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../components/api";

function DriverDashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    const driverdata = location.state;


    const checkendpoint = async () => {
        const response = await API.get("/api/get");
        console.log(response.data);
    };
    return (
        <>
            <div className="min-h-screen bg-slate-100 px-4 py-10">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-8 rounded-3xl shadow-lg text-center mb-8">
                        <h1 className="text-3xl font-bold text-blue-900 mb-3">Driver Dashboard</h1>
                        <h3 className="text-xl font-semibold text-slate-700 mb-3">Welcome to MoveMate</h3>
                        <p className="text-slate-500">Phone Number: {driverdata?.phone}</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-lg">
                        <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">What would you like to do?</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <button onClick={() => navigate("/driver/availablerequests")} className="bg-blue-600 text-white py-4 px-5 rounded-xl font-semibold hover:bg-blue-700 transition duration-200">View Available Requests</button>
                            <button onClick={() => navigate("/driver/myquotations")} className="bg-blue-600 text-white py-4 px-5 rounded-xl font-semibold hover:bg-blue-700 transition duration-200">My Quotations</button>
                            <button onClick={() => navigate("/driver/profile", { state: driverdata })} className="bg-blue-600 text-white py-4 px-5 rounded-xl font-semibold hover:bg-blue-700 transition duration-200">My Profile</button>
                            <button onClick={() => navigate("/driver/reviews")} className="bg-blue-600 text-white py-4 px-5 rounded-xl font-semibold hover:bg-blue-700 transition duration-200">View My Reviews</button>
                            <button onClick={() => navigate("/")} className="border border-red-500 text-red-600 py-4 px-5 rounded-xl font-semibold hover:bg-red-50 transition duration-200 sm:col-span-2">Logout</button>
                        </div>
                        {/* <button onClick={checkendpoint}>button</button> */}
                    </div>
                </div>
            </div>
        </>
    );
}
export default DriverDashboard;
