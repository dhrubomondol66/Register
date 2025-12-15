import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "../form.css";
import "../index.css";

export default function Login() {
    const navigate = useNavigate(); // For redirecting
    const [form, setForm] = useState({ username: "", password: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // ✅ Send POST request to /login/ endpoint
            const res = await API.post("/login/", form, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            // ✅ Store token and username in localStorage
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", res.data.username);

            alert("Login successful!");
            navigate("/dashboard"); // Redirect to dashboard
        } catch (err) {
            console.log(err);
            alert("Error: " + (err.response?.data?.detail || err.message));
        }
    };

    return (
        <div className="form-container">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    required
                />
                <input
                    name="password"
                    placeholder="Password"
                    type="password"
                    onChange={handleChange}
                    required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
