
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {

    const navigate = useNavigate();

    const [logindata, setLogindata] = useState({
        phone: "",
        password: ""
    });

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await API.post("/api/auth/login", logindata);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                const decode = jwtDecode(response.data.token);
                console.log(decode);

                if (decode.role === "customer") {

                    alert("Login successful");
                    navigate("/customer/dashboard", { state: response.data.user });

                } else if (decode.role === "driver") {

                    alert("Login successful");
                    navigate("/driver/dashboard", { state: response.data.user });

                }
            }

        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-xs border border-black">

                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

                <label htmlFor="phone" className="block mb-2 font-semibold">Phone Number</label>
                <input type="text" id="phone" name="phone" required placeholder="Enter your phone number" onChange={handlechange} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                <label htmlFor="password" className="block mb-2 font-semibold">Password</label>
                <input type="password" id="password" name="password" required placeholder="Enter your password" onChange={handlechange} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Login</button>

            </form>

        </div>
    );
}

export default Login;
