
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../components/api";

function MyRequests() {
    const [requests, setRequests] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        goodsType: "",
        description: "",
        from: "",
        to: "",
        date: "",
        pickupTime: "",
        vehicleType: ""
    });

    const navigate = useNavigate();

    useEffect(() => {
        getMyRequests();
    }, []);

    const getMyRequests = async () => {
        try {
            const response = await API.get("/api/request/myrequests", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setRequests(response.data.requests);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load your requests");
        }
    };

    const handleEdit = (request) => {
        setEditingId(request._id);

        setFormData({
            goodsType: request.goodsType,
            description: request.description,
            from: request.from,
            to: request.to,
            date: request.date,
            pickupTime: request.pickupTime,
            vehicleType: request.vehicleType
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (id) => {
        try {
            const response = await API.put(
                `/api/request/update/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert(response.data.message);

            setEditingId(null);
            getMyRequests();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to update request");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this goods request?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await API.delete(
                `/api/request/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert(response.data.message);

            setRequests(requests.filter(
                (request) => request._id !== id
            ));

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to delete request");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                    My Goods Requests
                </h1>

                <p className="text-slate-500 text-center mb-10">
                    View all your goods transportation requests
                </p>

                {requests.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl shadow text-center">
                        <p className="text-slate-500">
                            No goods requests found.
                        </p>
                    </div>
                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {requests.map((request) => (

                            <div key={request._id} className="bg-white p-6 rounded-2xl shadow-lg">

                                <h2 className="text-2xl font-bold text-blue-900 mb-5">
                                    {request.goodsType}
                                </h2>

                                {editingId === request._id ? (

                                    <div className="space-y-3">

                                        <label>Goods Type</label>
                                        <input
                                            name="goodsType"
                                            value={formData.goodsType}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Pickup Location</label>
                                        <input
                                            name="from"
                                            value={formData.from}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Destination</label>
                                        <input
                                            name="to"
                                            value={formData.to}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Date</label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Pickup Time</label>
                                        <input
                                            type="time"
                                            name="pickupTime"
                                            value={formData.pickupTime}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <label>Vehicle Type</label>
                                        <input
                                            name="vehicleType"
                                            value={formData.vehicleType}
                                            onChange={handleChange}
                                            className="w-full border p-2 rounded"
                                        />

                                        <button
                                            onClick={() => handleUpdate(request._id)}
                                            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                                        >
                                            Update Request
                                        </button>

                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="w-full bg-slate-500 text-white py-3 rounded-lg font-semibold hover:bg-slate-600"
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                ) : (

                                    <div className="space-y-3">

                                        <p><b>Description:</b> {request.description}</p>
                                        <p><b>Pickup Location:</b> {request.from}</p>
                                        <p><b>Destination:</b> {request.to}</p>
                                        <p><b>Date:</b> {request.date}</p>
                                        <p><b>Pickup Time:</b> {request.pickupTime}</p>
                                        <p><b>Vehicle Type:</b> {request.vehicleType}</p>
                                        <p><b>Status:</b> {request.status}</p>

                                    </div>

                                )}

                                {request.status === "Pending" && editingId !== request._id && (
                                    <div className="flex gap-3 mt-6">

                                        <button
                                            onClick={() => handleEdit(request)}
                                            className="w-full bg-yellow-500 text-white py-3 rounded-lg font-semibold hover:bg-yellow-600"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(request._id)}
                                            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
                                        >
                                            Delete
                                        </button>

                                    </div>
                                )}

                                {editingId !== request._id && request.status !== "Completed" && (
                                    <button
                                        onClick={() => navigate("/customer/viewquotations", {
                                            state: { requestId: request._id }
                                        })}
                                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mt-6"
                                    >
                                        View Quotations
                                    </button>
                                )}

                                {editingId !== request._id && request.status === "Completed" && (
                                    <button
                                        onClick={() => navigate(`/customer/givefeedback/${request._id}`)}
                                        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 mt-6"
                                    >
                                        Give Feedback
                                    </button>
                                )}

                            </div>

                        ))}

                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 mt-8">

                    <button
                        onClick={() => navigate("/customer/createrequests")}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                    >
                        Create Another Request
                    </button>

                    <button
                        onClick={() => navigate("/customer/dashboard")}
                        className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50"
                    >
                        Back to Dashboard
                    </button>

                </div>

            </div>

        </div>
    );
}

export default MyRequests;
