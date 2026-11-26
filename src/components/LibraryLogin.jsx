import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LibraryLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    function loginCheck(){
        if (username === "admin" && password === "12345") {
            navigate("/dashboard")
        } else {
            alert("Invalid username or password")
        }
    }

    function handleLogin(e) {
        e.preventDefault();
        if (username === "" || password === "") {
            setMessage("Please fill in all fields");
        } else {
            setMessage("");
            loginCheck();
            setUsername("");
            setPassword("");
        }
    }

    return (
        <main style={{ margin: "40px 0", padding: "10px", border: "2px solid black" }}>
            <h2>LIBRARY LOGIN</h2>

            <form onSubmit={handleLogin}>
                <label>Username:</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <br />

                <label>Password:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br />

                <button type="submit">
                    Login
                </button>
            </form>

            <p>{message}</p>
        </main>
    );
}

export default LibraryLogin
