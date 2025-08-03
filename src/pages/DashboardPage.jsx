//We import React hooks and AuthContext to use user info, token, and the logout function
import { useContext, useState, useEffect } from "react";

//This line brings in our shared AuthContext file so we can access it globally
import AuthContext from "../context/AuthContext.jsx";

//We import useNavigate to redirect user after logout
import { useNavigate } from "react-router-dom";

//This function is the component that will display the dashboard
function DashboardPage() {
    //This will distructure the user's info, JWT token, and logout function from AuthContex
    //It will also let us know who is logged in, gets their token for API calls, and log out if needed
    const { user, token, logout } = useContext(AuthContext);

    //This line gives us access to navigate between pages (like redirecting to login after you logout)
    const navigate = useNavigate();

    //This line will set up local state to store projects that we fetched from backend, it starts as an empty array
    const [projects, setProjects] = useState([]);

    //This is another state to keep track of whether we are currently loading data (Boolean: T/F)
    const [loading, setLoading] = useState(true);

    //This function will run when the user clicks the logout button
    //It also clears the user/token info and sends user back to the login page
    const handleLogout = () => {
        logout(); //clears user and token in context
        navigate("/login"); //redirects the user to login page
    };

    //useEffect hook will run after the comoponent loads and whenever the token changes
    useEffect(() => {
        //Define an async function inside useEffect so we can use await
        const fetchProjects = async () => {
            try {
                //This will send a GET request to backend to get a list of projects for the logged in user
                //We include the JWT token in the authorization header for secure access
                const res = await fetch('http://localhost:5000/api/projects', {
                    headers: {
                        Authorization: `Bearer ${token}`, // `Bearer` prefix is standard for JWT auth
                    },
                });

                //If the response is not ok (status code is not 200), we throw an error
                if (!res.ok) {
                    throw new Error("Failed to fetch projects");
                }

                //This will convert the JSON response from the backend into a JS object/array
                const data = await res.json();

                //This saves the list of projects into our projects state variable
                setProjects(data);

                //Once we get the data, we turn off the loading indicator
                setLoading(false);
            } catch (err) {
                //If there's an error anywhere in the process above, log it to console
                console.error("Error fetching projects:", err);

                //This will also turn off loading so the UI doesn't stay stuck on loading the message
                setLoading(false);
            }
        };

        // Only fetch projects if we have a valid JWT token (user is logged in)
        if (token) {
            fetchProjects(); // Call the async function to get projects from backend
        }
    }, [token]); // Dependency array tells React to re-run this effect if 'token' changes

    //This returns the dashboard content that will show on the user's screen
    return ( 
        <div className="dashboard-container">

            <div className="dashboard-box">
            <h2 className="dashboard-title">Welcome to your Dashboard</h2>

            {/*This conditional checks if the user exists */}
            {/*If yes, it will show their name or email. If not, it will show a loading message. */}
            {user ? (
                <p className="user-greeting">Hello, <span className="bold-name"> {user.name || user.email}</span>!
                </p> /* shows a name if it exists, if not, shows email */
            ) : (
                <p className="muted-text">Loading user info...</p> /*this shows when user info is still loading and not yet available */
            )}

            {/*This button logs the user out and sends them back to the login page */}

            <div className="logout-wrapper">
            <button onClick={handleLogout} className="logout-button">Logout</button>
            </div>

            <h3 className="section-title">Your Projects</h3>

            {/* This is the client-side routing lets us switch between pages (Login, Register, etc.) without reloading the browser */}
            {loading ? (
                <p className="muted-text">loading projects...</p> /*this will display while we wait for API response*/
            ) : projects.length > 0 ? (
                //if the project exists, render a list of project names
                <ul className="project-list">
                    {projects.map((project) => (
                        //Each list item must have a unique key (project._id here)
                        <li key={project._id} className="project-item">{project.name}</li>
                    ))}
                </ul>
            ) : (
                <p className="muted-text">No projects found.</p> /*shows if the user has no projects*/
            )}
            </div>
        </div>
    );
}

//This line makes the component available to use in App.jsx
export default DashboardPage;
