import { useNavigate } from "react-router-dom";
// This line lets us use React's useState hook to track data that changes, like email and password inputs
import { useState } from "react";
// This line lets us use React's useContext hook to access global data and functions (like login info)
import { useContext } from "react";
// This imports our AuthContext to get/set the current user and token globally
import AuthContext from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

// This function is our LoginPage component — it controls everything the user sees on the login page
function LoginPage() {
    
    // These lines create state variables to keep track of email and password input values
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // This line accesses setUser and setToken functions from AuthContext
    // so we can save user info and token when login is successful
    const { setUser, setToken } = useContext(AuthContext);
    
    //This line lets us direct the user to another page(like the dashboard)
    const navigate = useNavigate();

    // This function runs when the login form is submitted (button clicked)
    const handleLogin = async (e) => {
        e.preventDefault(); // Prevents page from refreshing when form is submitted
      console.log("Attempting login with:", email, password);

        // Try block to attempt login and catch any errors
        try {
            // Send POST request to backend API with email and password as JSON
            const res = await fetch("http://localhost:5000/api/users/login", {
                method: "POST", // Use POST to send data securely
                headers: {
                    "Content-Type": "application/json", // Tell backend we send JSON data
                },
                body: JSON.stringify({ email, password }), // Converts JS object to JSON string
            });

            // Convert response JSON string into JavaScript object
            const data = await res.json();
            console.log("Server response:", data);

            //This line says if the response is okay then the user's info and token will be saved
            if (res.ok) {
                setUser(data); // Save user info in global context
                setToken(data.token); // Save token for authenticated requests
                navigate("/dashboard"); //This redirects the user after a successful login
              
              //if not, then we'll alert the user that login has failed  
            } else {
                alert(data.message); // Show error message if login failed
            }
        } catch (err) {
            console.error("Login error:", err); // Log network or other errors
        }
    };

    // This return shows the UI: a simple form for email and password inputs with a login button
    return (
        <div className="login-container">
            <div className="login-box">

            <h2 className="login-title">Login</h2>

            <form onSubmit={handleLogin} className="login-form">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} className="login-input"// Update email state as user types
                    
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} className="login-input"// Update password state as user types
                
                />
                <button type="submit" className="login-button">Login</button>
            </form>

            {/* This will handle the Register button, if it's a new user */}
            <p className="register-text">
                New here? <Link to="/register">Register</Link>
            </p>
            </div>
        </div>
    );
}

// This line makes the LoginPage component available to import and use in other files
export default LoginPage;