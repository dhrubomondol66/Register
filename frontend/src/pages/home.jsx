export default function Home() {
    const username = localStorage.getItem("username");
    return (
        <div style={{ padding: "50px", textAlign: "center" }}>
            {username ? <h1>Welcome, {username} 👋</h1> : <h1>Welcome to Home Page</h1>}
        </div>
    );
}
