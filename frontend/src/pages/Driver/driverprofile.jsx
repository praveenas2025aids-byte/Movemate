import { useEffect, useState } from "react";
import API from "../../components/api";

function DriverProfile() {
    const [profile, setProfile] = useState("");

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {
        try {
            const response = await API.get("/api/driver/profile", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setProfile(response.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    if (!profile) {
        return <p>Loading profile...</p>;
    }

    return (
        <div>
            <h1>Driver Profile</h1>

            <p>Name: {profile.name}</p>
            <p>Phone: {profile.phone}</p>
            <p>Experience: {profile.experience} years</p>
        </div>
    );
}

export default DriverProfile;