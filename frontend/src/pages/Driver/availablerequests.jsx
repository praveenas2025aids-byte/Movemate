
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function AvailableRequests() {
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAvailableRequests();
    }, []);

    const getAvailableRequests = async () => {
        try {
            const response = await API.get("/api/request/available-requests", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setRequests(response.data.requests);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load requests");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-6">
                Available Goods Requests
            </h1>

            {requests.length === 0 ? (
                <p className="text-slate-600 text-lg">
                    No available requests found.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {requests.map((request) => (
                        <div key={request._id} className="bg-white p-6 rounded-2xl shadow-lg">

                            <h2 className="text-xl font-bold text-blue-900 mb-4">
                                {request.goodsType}
                            </h2>

                            <p><b>Customer Name:</b> {request.customer?.name}</p>
                            <p><b>Customer Phone:</b> {request.customer?.phone}</p>
                            <p><b>Description:</b> {request.description}</p>
                            <p><b>Pickup Location:</b> {request.from}</p>
                            <p><b>Destination:</b> {request.to}</p>
                            <p><b>Date:</b> {request.date}</p>
                            <p><b>Pickup Time:</b> {request.pickupTime}</p>
                            <p><b>Vehicle Type:</b> {request.vehicleType}</p>
                            <p><b>Status:</b> {request.status}</p>

                            <button
                                onClick={() => navigate(`/driver/submitquotation/${request._id}`)}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mt-5"
                            >
                                Submit Quotation
                            </button>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AvailableRequests;
