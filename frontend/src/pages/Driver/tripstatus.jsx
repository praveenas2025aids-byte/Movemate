
import { useEffect, useState } from "react";
import API from "../../components/api";

function TripStatus() {
    const [trips, setTrips] = useState([]);

    useEffect(() => {
        getMyTrips();
    }, []);

    const getMyTrips = async () => {
        try {
            const response = await API.get("/api/request/my-trips", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setTrips(response.data.trips);
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load trips");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const response = await API.put(
                `/api/request/trip-status/${id}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert(response.data.message);
            getMyTrips();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to update trip status");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                    My Trip Status
                </h1>

                <p className="text-slate-500 text-center mb-10">
                    Manage your accepted goods transportation trips
                </p>

                {trips.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl shadow text-center">
                        <p className="text-slate-500">
                            No accepted trips found.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {trips.map((trip) => (
                            <div
                                key={trip._id}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <h2 className="text-2xl font-bold text-blue-900 mb-5">
                                    {trip.request?.goodsType}
                                </h2>

                                <div className="space-y-3">

                                    <p>
                                        <b>Customer:</b>{" "}
                                        {trip.request?.customer?.name}
                                    </p>

                                    <p>
                                        <b>Phone:</b>{" "}
                                        {trip.request?.customer?.phone}
                                    </p>

                                    <p>
                                        <b>Description:</b>{" "}
                                        {trip.request?.description}
                                    </p>

                                    <p>
                                        <b>From:</b>{" "}
                                        {trip.request?.from}
                                    </p>

                                    <p>
                                        <b>To:</b>{" "}
                                        {trip.request?.to}
                                    </p>

                                    <p>
                                        <b>Date:</b>{" "}
                                        {trip.request?.date}
                                    </p>

                                    <p>
                                        <b>Pickup Time:</b>{" "}
                                        {trip.request?.pickupTime}
                                    </p>

                                    <p>
                                        <b>Vehicle Type:</b>{" "}
                                        {trip.vehicleType}
                                    </p>

                                    <p>
                                        <b>Vehicle Number:</b>{" "}
                                        {trip.vehicleNumber}
                                    </p>

                                    <p>
                                        <b>Amount:</b> ₹{trip.amount}
                                    </p>

                                    <p>
                                        <b>Trip Status:</b>{" "}
                                        <span className="font-bold text-blue-700">
                                            {trip.request?.status}
                                        </span>
                                    </p>

                                </div>

                                {trip.request?.status === "Accepted" && (
                                    <button
                                        onClick={() => updateStatus(
                                            trip.request._id,
                                            "In Progress"
                                        )}
                                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 mt-6"
                                    >
                                        Start Trip
                                    </button>
                                )}

                                {trip.request?.status === "In Progress" && (
                                    <button
                                        onClick={() => updateStatus(
                                            trip.request._id,
                                            "Completed"
                                        )}
                                        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 mt-6"
                                    >
                                        Complete Trip
                                    </button>
                                )}

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default TripStatus;
