export default function Dashboard() {
    const handleLogout = () => {
        localStorage.clear();          // remove token and username
        window.location.href = "/login"; // redirect to login
    };

    return (
        <div className="dashboard" style={{ textAlign: "center", padding: "50px" }}>
            <h1>Welcome to Dashboard 🎉</h1>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
