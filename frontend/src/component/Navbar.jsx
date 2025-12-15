import { Link } from "react-router-dom";

export default function Navbar() {
    const username = localStorage.getItem("username");

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <nav style={{ padding: "10px", background: "#eee" }}>
            <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
            {!username && <Link to="/register" style={{ marginRight: "10px" }}>Register</Link>}
            {!username && <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>}
            {username && <Link to="/dashboard" style={{ marginRight: "10px" }}>Dashboard</Link>}
            {username && <button onClick={handleLogout}>Logout</button>}
        </nav>
    );
}
