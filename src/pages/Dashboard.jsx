//This line lets use use data from AuthContext (like the logged-in user)
import { useContext } from "react";

//This line bring in our shared AuthContext file
import AuthContext from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

//This function is the component that will display the dashboard
function DashboardPage() {
    //This line will get the user's data and logout function from AuthContext
    const { user, logout } = useContext(AuthContext);

    //This line gives us access to navigate between pages (like redirecting to login after you logout)
    const navigate = useNavigate();

    //This function will run when the user clicks the logout button
    const handleLogout = () => {
        logout (); //clears user and token in context
        navigate("/login"); //redirects the user to login page
    };

    //This returns the dashboard content that will show on the user's screen
    return (
        <div>
            <h2>Welcome to your Dashboard</h2>
            {/*This conditional checks if the user exists */}
            {/*If yes, it will show their name or email. If not, it will show a loading message. */}
            {user ? (
                <p>Hello, {user.name || user.email}!</p>
            ) : (
                <p>Loading user info...</p>
            )}
            
            {/*This button logs the user out and sends them back to the login page */}
            <button onClick={handleLogout}>Logout</button>

        </div>
    );
}

//This line makes the component available to use in App.jsx
export default DashboardPage;
