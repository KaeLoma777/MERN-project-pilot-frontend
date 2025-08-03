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

    //This line will show loading when we're creating a project
    const [creating, setCreating] = useState(false);

    //This will show errors when we're fetching or creating projects
    const [error, setError] = useState(null);

    //This will show use the form to create projects
    const [showCreateForm, setShowCreateForm] = useState(false);

    //This will track our new project form inputs
    const [newProjectName, setNewProjectName] = useState("");
    const [newProjectDescription, setNewProjectDescription] = useState("");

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

    //This line handles new project submission form
    const handleCreateProject = async (e) => {
        e.preventDefault(); //This will prevent form default submit reload
        setCreating(true);
        setError(null);

        try {
            const res = await fetch("http://localhost:5000/api/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`, //include token for auth
                },
                body: JSON.stringify({
                    name: newProjectName,
                    description: newProjectDescription,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to create project");
            }

            const createdProject = await res.json();

            //Add new project to state list to update UI instantly
            setProjects((prev) => [...prev, createdProject]);

            //Reset form fields
            setNewProjectName("");
            setNewProjectDescription("");
        } catch (err) {
            setError(err.message);
        } finally {
            setCreating(false);
        }
    };

    //This returns the dashboard content that will show on the user's screen
    return (
        <div className="dashboard-container">
            <div className="dashboard-box">
                <h2 className="dashboard-title">Welcome to your Dashboard</h2>

                {user ? (
                    <p className="user-greeting">
                        Hello, <span className="bold-name">{user.name || user.email}</span>!
                    </p>
                ) : (
                    <p className="muted-text">Loading user info...</p>
                )}

                <div className="logout-wrapper">
                    <button onClick={handleLogout} className="logout-button">
                        Logout
                    </button>
                </div>

                <h3 className="section-title">Your Projects</h3>

                <button
                    onClick={() => setShowCreateForm((show) => !show)}
                    className="form-button"
                >
                    {showCreateForm ? "Cancel" : "New Project"}
                </button>

                {/* ✅ Corrected section starts here */}
                {showCreateForm && (
                    <>
                        <form onSubmit={handleCreateProject} className="form">
                            <input
                                type="text"
                                placeholder="Project Name"
                                value={newProjectName}
                                onChange={(e) => setNewProjectName(e.target.value)}
                                className="form-input"
                                required
                                disabled={creating}
                            />
                            <textarea
                                placeholder="Project Description"
                                value={newProjectDescription}
                                onChange={(e) => setNewProjectDescription(e.target.value)}
                                className="form-input"
                                rows={3}
                                disabled={creating}
                            />
                            <button type="submit" className="form-button" disabled={creating}>
                                {creating ? "Creating..." : "Create Project"}
                            </button>
                        </form>

                        {error && <p className="muted-text error-text">{error}</p>}
                    </>
                )}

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
    )
};

//This line makes the component available to use in App.jsx
export default DashboardPage;
