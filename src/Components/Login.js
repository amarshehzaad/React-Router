import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        // Setting it as a string "true" for consistency
        localStorage.setItem('login', 'true');
        navigate("/");
    };

    useEffect(() => {
        let login = localStorage.getItem('login');
        if (login === 'true') {
            navigate('/');
        }
    }, [navigate]);

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>Login Page</h1>
            <input type="text" placeholder="Username" />
            <br /><br />
            <input type="password" placeholder="Password" />
            <br /><br />
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Login;