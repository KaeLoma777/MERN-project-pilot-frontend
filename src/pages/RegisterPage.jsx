//This line lets us track form input values like (name, email, and password)
import { useState } from "react";

//This line lets us redirect the user after a successful registration
import { useNavigate } from "react-router-dom";

//This function is for out Register page component
function RegisterPage() {

    //These lines create state variables to track what the user types into the form
    const [name, setName] = useState(""); //This tracks the name input
    const [email, setEmail] = useState(""); //This tracks the email input
    const [password, setPassword] = useState(""); //This tracks the password input

    //This line will allow us to redirect the user to another page after registration
    const navigate = useNavigate();

    //This function runs when the user submits the registration form
    const handleRegister = async (e) => {
        e.preventDefault(); //This prevents the page from refreshing

        try {
            //This will send a POST request to the backend to create a new user
            const res = await fetch("http://localhost:5000/api/users/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }), //This sends name, email and password as JSON
            });

            const data = await res.json(); //This converts the response to a JS object

            if (res.ok) {
                alert("Account created! Please log in to continue.");
                navigate("/login"); //This will redirect the user to the login page after they successfully register
            } else {
                alert(data.message); //This will show an error message from the server
            }
        } catch (err) {
            console.error("Registration error:", err); //This will show error in the browser console
            alert("Oops! Something went wrong. Please try again.");
        }

    }

    return (
        <div className="form-page-container">
            <div className="form-box">
            <h2 className="form-title">Register</h2>

            {/* This form will run handleRegister when the register form is submitted */}
            <form onSubmit={handleRegister} className="form">

                {/* This will hold the input field for name */}
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="form-input" />

                {/* This will hold the input field for email */}
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" />

                {/* This will hold the input for password */}
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" />

                {/* This will be the button that submits the form for register */}
                <button type="submit" className="form-button">Register</button>
            </form>
            </div>
        </div>
    );

};


//This line allows other files to import and use RegisterPage
export default RegisterPage;
