import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", email: "", password: "" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/register/", form, {
                headers: { "Content-Type": "application/json" },
            });

            // Store token & username after registration
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", res.data.username);

            alert("Registration successful!");
            navigate("/dashboard"); // redirect to dashboard
        } catch (err) {
            console.log(err);
            alert("Error: " + (err.response?.data?.detail || err.message));
        }
    };


    return (
        <div className="form-container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <input name="username" placeholder="Username" required onChange={handleChange} />
                <input name="email" placeholder="Email" type="email" required onChange={handleChange} />
                <input name="password" placeholder="Password" type="password" required onChange={handleChange} />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
