
import { useNavigate } from "react-router-dom";
import { loginschema } from "../../components/FormSchema/loginschema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../../components/api";

function CustomerLogin() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginschema)
    });

    const onSubmit = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/customer/login", data);
            console.log(response.data);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                alert("Customer login successful");
                navigate("/customer", { state: response.data.user });
            }
        } catch (error) {
            console.log(error.response.data);
        }
    };

    return (
        <>
            <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
                <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-lg">
                    <h1 className="text-3xl font-bold text-blue-900 text-center mb-2">Customers Login</h1>
                    <p className="text-slate-500 text-center mb-8">Welcome back to MoveMate</p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <label className="block text-slate-700 font-semibold mb-2">Phone Number:</label>
                        <input type="text" placeholder="Enter phone number" {...register("phone")} className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
                        <p className="text-red-500 text-sm mt-1 mb-5">{errors.phone?.message}</p>
                        <label className="block text-slate-700 font-semibold mb-2">Password:</label>
                        <input type="password" placeholder="Enter password" {...register("password")} className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" />
                        <p className="text-red-500 text-sm mt-1 mb-6">{errors.password?.message}</p>
                        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200">Login</button>
                    </form>
                    <p className="text-center text-slate-500 mt-6">New customer? <span onClick={() => navigate("/customerregister")} className="text-blue-600 font-semibold cursor-pointer hover:underline">Register</span></p>
                </div>
            </div>
        </>
    );
}

export default CustomerLogin;
