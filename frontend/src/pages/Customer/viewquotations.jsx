
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../components/api";

function ViewQuotations() {
    const location = useLocation();
    const navigate = useNavigate();

    const requestId = location.state?.requestId;

    const [quotations, setQuotations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (requestId) {
            getQuotations();
        } else {
            setLoading(false);
        }
    }, [requestId]);

    const getQuotations = async () => {
        try {
            const response = await API.get(
                `/api/quotation/request/${requestId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            setQuotations(response.data.quotations);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load quotations");
        } finally {
            setLoading(false);
        }
    };

    const acceptQuotation = async (id) => {
        const confirmAccept = window.confirm(
            "Are you sure you want to accept this quotation?"
        );

        if (!confirmAccept) return;

        try {
            const response = await API.put(
                `/api/quotation/accept/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert(response.data.message);
            getQuotations();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to accept quotation");
        }
    };

    const rejectQuotation = async (id) => {
        const confirmReject = window.confirm(
            "Are you sure you want to reject this quotation?"
        );

        if (!confirmReject) return;

        try {
            const response = await API.put(
                `/api/quotation/reject/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert(response.data.message);
            getQuotations();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to reject quotation");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                    Driver Quotations
                </h1>

                <p className="text-slate-500 text-center mb-10">
                    Compare driver details and quotation amounts
                </p>

                {!requestId ? (
                    <div className="bg-white p-8 rounded-2xl shadow text-center">
                        Please select a goods request first.
                    </div>
                ) : loading ? (
                    <p className="text-center">Loading quotations...</p>
                ) : quotations.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl shadow text-center">
                        No quotations received for this request yet.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {quotations.map((quotation) => (
                            <div
                                key={quotation._id}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <h2 className="text-xl font-bold text-blue-900 mb-5">
                                    Driver Details
                                </h2>

                                <div className="space-y-3">
                                    <p><b>Driver Name:</b> {quotation.driver?.name}</p>
                                    <p><b>Phone:</b> {quotation.driver?.phone}</p>
                                    <p><b>Experience:</b> {quotation.driver?.experience}</p>
                                    <hr />
                                    <p><b>Vehicle Type:</b> {quotation.vehicleType}</p>
                                    <p><b>Vehicle Number:</b> {quotation.vehicleNumber}</p>
                                    <p><b>Amount:</b> ₹{quotation.amount}</p>
                                    <p><b>Status:</b> {quotation.status}</p>
                                </div>

                                {quotation.status === "Pending" && (
                                    <div className="flex gap-3 mt-6">
                                        <button
                                            onClick={() => acceptQuotation(quotation._id)}
                                            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                                        >
                                            Accept
                                        </button>

                                        <button
                                            onClick={() => rejectQuotation(quotation._id)}
                                            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}

                            </div>
                        ))}

                    </div>
                )}

                <button
                    onClick={() => navigate("/customer/myrequests")}
                    className="w-full max-w-md mx-auto block border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 mt-8"
                >
                    Back to My Requests
                </button>

            </div>
        </div>
    );
}

export default ViewQuotations;
