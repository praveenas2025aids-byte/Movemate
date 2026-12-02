
import { useEffect } from "react";
import { useState } from "react";
import API from "../../components/api";

function Driverdetails() {
    const [driverData, setDriverData] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/customer/drivers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setDriverData(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response.data);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white p-8 rounded-2xl shadow-md overflow-x-auto">
                    <h1 className="text-3xl font-bold text-blue-900 text-center mb-6">Available Driver Details</h1>

                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-blue-100">
                                <th className="border p-3">S.No</th>
                                <th className="border p-3">Driver ID</th>
                                <th className="border p-3">Name</th>
                                <th className="border p-3">Phone</th>
                                <th className="border p-3">Experience</th>
                            </tr>
                        </thead>

                        <tbody>
                            {driverData.map((driver, index) => (
                                <tr key={driver._id}>
                                    <td className="border p-3">{index + 1}</td>
                                    <td className="border p-3">{driver._id}</td>
                                    <td className="border p-3">{driver.name}</td>
                                    <td className="border p-3">{driver.phone}</td>
                                    <td className="border p-3">{driver.experience}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Driverdetails;
