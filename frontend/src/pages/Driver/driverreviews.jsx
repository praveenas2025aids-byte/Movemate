
import { useEffect, useState } from "react";
import API from "../../components/api";

function DriverReviews() {
    const [reviews, setReviews] = useState([]);
    const [totalReviews, setTotalReviews] = useState(0);
    const [averageRating, setAverageRating] = useState(0);

    useEffect(() => {
        getDriverReviews();
    }, []);

    const getDriverReviews = async () => {
        try {
            const response = await API.get("/api/feedback/driver-reviews", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setReviews(response.data.reviews);
            setTotalReviews(response.data.totalReviews);
            setAverageRating(response.data.averageRating);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load reviews");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                    Customer Reviews
                </h1>

                <p className="text-slate-500 text-center mb-10">
                    View ratings and feedback from your customers
                </p>

                <div className="bg-white p-8 rounded-2xl shadow-md mb-8 text-center">

                    <h2 className="text-xl font-bold text-blue-900 mb-4">
                        Your Overall Rating
                    </h2>

                    <p className="text-4xl font-bold text-blue-700">
                        {averageRating} / 5
                    </p>

                    <p className="text-slate-500 mt-4">
                        Based on {totalReviews} customer reviews
                    </p>

                </div>

                {reviews.length === 0 ? (

                    <div className="bg-white p-8 rounded-2xl shadow-md text-center">
                        <p className="text-slate-500">
                            No customer reviews available yet.
                        </p>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {reviews.map((review) => (

                            <div
                                key={review._id}
                                className="bg-white p-6 rounded-2xl shadow-md"
                            >

                                <h2 className="text-xl font-bold text-blue-900 mb-4">
                                    {review.customer?.name || "Customer"}
                                </h2>

                                <p className="text-slate-700 mb-3">
                                    <b>Rating:</b> {review.rating} / 5
                                </p>

                                <p className="text-slate-700 mb-4">
                                    <b>Feedback:</b> {review.feedback}
                                </p>

                                <hr className="my-4" />

                                <h3 className="font-bold text-blue-900 mb-3">
                                    Trip Details
                                </h3>

                                <p className="mb-2">
                                    <b>Goods Type:</b> {review.request?.goodsType}
                                </p>

                                <p className="mb-2">
                                    <b>From:</b> {review.request?.from}
                                </p>

                                <p className="mb-2">
                                    <b>To:</b> {review.request?.to}
                                </p>

                                <p>
                                    <b>Date:</b> {review.request?.date}
                                </p>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default DriverReviews;
