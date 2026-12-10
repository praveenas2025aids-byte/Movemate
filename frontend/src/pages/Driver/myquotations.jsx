
import { useEffect, useState } from "react";
import API from "../../components/api";

function MyQuotations() {
    const [quotations, setQuotations] = useState([]);

    useEffect(() => {
        getMyQuotations();
    }, []);

    const getMyQuotations = async () => {
        try {
            const response = await API.get("/api/quotation/myquotations", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setQuotations(response.data.quotations);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load quotations");
        }
    };

    const deleteQuotation = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this quotation?");

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await API.delete(`/api/quotation/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            alert(response.data.message);
            getMyQuotations();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to delete quotation");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-8">

            <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                My Quotations
            </h1>

            <p className="text-slate-500 text-center mb-10">
                View all the quotations you have submitted
            </p>

            {quotations.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl shadow text-center">
                    <p className="text-slate-500">
                        You have not submitted any quotations yet.
                    </p>
                </div>
            ) : (
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

                    {quotations.map((quotation) => (
                        <div key={quotation._id} className="bg-white p-6 rounded-2xl shadow-lg">

                            <h2 className="text-xl font-bold text-blue-900 mb-4">
                                {quotation.request?.goodsType}
                            </h2>

                            <p><b>From:</b> {quotation.request?.from}</p>
                            <p><b>To:</b> {quotation.request?.to}</p>
                            <p><b>Date:</b> {quotation.request?.date}</p>
                            <p><b>Pickup Time:</b> {quotation.request?.pickupTime}</p>

                            <hr className="my-4" />

                            <p><b>Vehicle Type:</b> {quotation.vehicleType}</p>
                            <p><b>Vehicle Number:</b> {quotation.vehicleNumber}</p>
                            <p><b>Amount:</b> ₹{quotation.amount}</p>
                            <p><b>Status:</b> {quotation.status}</p>

                            {quotation.status === "Pending" && (
                                <button
                                    onClick={() => deleteQuotation(quotation._id)}
                                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 mt-5"
                                >
                                    Delete Quotation
                                </button>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyQuotations;
