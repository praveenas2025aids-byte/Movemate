
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { feedbackschema } from "../../components/FormSchema/feedback";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../../components/api";

function GiveFeedback() {
    const navigate = useNavigate();
    const { requestId } = useParams();

    const [existingFeedback, setExistingFeedback] = useState(null);
    const [loading, setLoading] = useState(true);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(feedbackschema),
        defaultValues: {
            rating: "",
            feedback: ""
        }
    });

    useEffect(() => {
        getMyFeedback();
    }, [requestId]);

    const getMyFeedback = async () => {
        try {
            const response = await API.get(
                `/api/feedback/my-feedback/${requestId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response.data.feedback) {
                setExistingFeedback(response.data.feedback);

                reset({
                    rating: String(response.data.feedback.rating),
                    feedback: response.data.feedback.feedback
                });
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to load feedback");
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            let response;

            if (existingFeedback) {
                response = await API.put(
                    `/api/feedback/update/${requestId}`,
                    data,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            } else {
                response = await API.post(
                    `/api/feedback/submit/${requestId}`,
                    data,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
            }

            alert(response.data.message);
            navigate("/customer/myrequests");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to save feedback");
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Loading feedback...</p>;
    }

    return (
        <>
            <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
                <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-lg">

                    <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">
                        {existingFeedback ? "Update Feedback" : "Give Feedback"}
                    </h1>

                    <p className="text-slate-500 text-center mb-8">
                        Share your experience with the driver
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <label className="block text-slate-700 font-semibold mb-2">
                            Driver Rating (1 to 5):
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="5"
                            placeholder="Enter rating"
                            {...register("rating")}
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        />

                        <p className="text-red-500 text-sm mt-1 mb-5">
                            {errors.rating?.message}
                        </p>

                        <label className="block text-slate-700 font-semibold mb-2">
                            Written Feedback:
                        </label>

                        <textarea
                            placeholder="Enter your feedback"
                            {...register("feedback")}
                            className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        ></textarea>

                        <p className="text-red-500 text-sm mt-1 mb-6">
                            {errors.feedback?.message}
                        </p>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                        >
                            {existingFeedback ? "Update Feedback" : "Submit Feedback"}
                        </button>

                    </form>

                    <button
                        onClick={() => navigate("/customer/myrequests")}
                        className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-200 mt-4"
                    >
                        Back to My Requests
                    </button>

                </div>
            </div>
        </>
    );
}

export default GiveFeedback;
