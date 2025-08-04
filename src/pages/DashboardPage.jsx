//We import React hooks and AuthContext to use user info, token, and the logout function
import { useContext, useState, useEffect } from "react";

//This line brings in our shared AuthContext file so we can access it globally
import AuthContext from "../context/AuthContext.jsx";

//We import useNavigate to redirect user after logout
import { useNavigate } from "react-router-dom";

//This function is the component that will display the dashboard
function DashboardPage() {
    //This will destructure the user's info, JWT token, and logout function from AuthContext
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

    //This will show errors when we're fetching, creating or updating projects
    const [error, setError] = useState(null);

    //This will show/hide the form to create new projects
    const [showCreateForm, setShowCreateForm] = useState(false);

    //These will track our new project form inputs
    const [newProjectName, setNewProjectName] = useState("");
    const [newProjectDescription, setNewProjectDescription] = useState("");

    //These will track which project is currently being edited
    const [editingProjectId, setEditingProjectId] = useState(null);
    const [editProjectName, setEditProjectName] = useState("");
    const [editProjectDescription, setEditProjectDescription] = useState("");

    //This function will run when the user clicks the logout button
    //It also clears the user/token info and sends user back to the login page
    const handleLogout = () => {
        logout(); //clears user and token in context
        navigate("/login"); //redirects the user to login page
    };

    //useEffect hook will run after the component loads and whenever the token changes
    useEffect(() => {
        //This function fetches projects from the backend API
        const fetchProjects = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/projects', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch projects");
                }

                const data = await res.json();
                setProjects(data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching projects:", err);
                setLoading(false);
                setError("Failed to fetch projects");
            }
        };

        // Only fetch if token exists
        if (token) {
            fetchProjects();
        }
    }, [token]);

    //This handles the new project submission form
    const handleCreateProject = async (e) => {
        e.preventDefault(); //Prevent full page reload
        setCreating(true);
        setError(null);

        try {
            const res = await fetch("http://localhost:5000/api/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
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
            setProjects((prev) => [...prev, createdProject]); //Add to existing list
            setNewProjectName("");
            setNewProjectDescription("");
        } catch (err) {
            setError(err.message);
        } finally {
            setCreating(false);
        }
    };

    //This function handles deleting a project
    const handleDeleteProject = async (projectId) => {
        setError(null);
        try {
            const res = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to delete project");
            }

            //Filter out the deleted project from local state
            setProjects((prev) => prev.filter((project) => project._id !== projectId));
        } catch (err) {
            console.error("Error deleting project:", err);
            setError(err.message);
        }
    };

    //This function handles updating a project when 'Save' is clicked
    const handleUpdateProject = async (e, projectId) => {
        e.preventDefault(); //Prevent form reload
        setError(null);

        try {
            const res = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: editProjectName,
                    description: editProjectDescription,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to update project");
            }

            const updatedProject = await res.json();
            setProjects((prev) =>
                prev.map((p) => (p._id === projectId ? updatedProject : p))
            );

            //Reset editing state
            setEditingProjectId(null);
            setEditProjectName("");
            setEditProjectDescription("");
        } catch (err) {
            console.error("Error updating project:", err);
            setError(err.message);
        }
    };

    //This returns the dashboard content that will show on the user's screen
    return (
        <div className="dashboard-container">
            <div className="dashboard-box">
                <h2 className="dashboard-title">Welcome to your Dashboard</h2>

                {/* Display user info or loading state */}
                {user ? (
                    <p className="user-greeting">
                        Hello, <span className="bold-name">{user.name || user.email}</span>!
                    </p>
                ) : (
                    <p className="muted-text">Loading user info...</p>
                )}

                {/* Logout button */}
                <div className="logout-wrapper">
                    <button onClick={handleLogout} className="logout-button">Logout</button>
                </div>

                <h3 className="section-title">Your Projects</h3>

                {/* Toggle show/hide form */}
                <button onClick={() => setShowCreateForm(!showCreateForm)} className="form-button">
                    {showCreateForm ? "Cancel" : "New Project"}
                </button>

                {/* Form to create a new project */}
                {showCreateForm && (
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
                )}

                {/* Show error message if exists */}
                {error && <p className="muted-text error-text">{error}</p>}

                {/* Show loading, project list, or fallback */}
                {loading ? (
                    <p className="muted-text">Loading projects...</p>
                ) : projects.length > 0 ? (
                    <ul className="project-list">
                        {projects.map((project) => (
                            <li key={project._id} className="project-item">
                                {editingProjectId === project._id ? (
                                    // If editing, show update form
                                    <form onSubmit={(e) => handleUpdateProject(e, project._id)} className="form">
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={editProjectName}
                                            onChange={(e) => setEditProjectName(e.target.value)}
                                            required
                                        />
                                        <textarea
                                            className="form-input"
                                            rows={3}
                                            value={editProjectDescription}
                                            onChange={(e) => setEditProjectDescription(e.target.value)}
                                            required
                                        />
                                        <button type="submit" className="form-button">Save</button>
                                        <button type="button" className="form-button cancel-button" onClick={() => setEditingProjectId(null)}>Cancel</button>
                                    </form>
                                ) : (
                                    // If not editing, show normal project info with Edit/Delete
                                    <div className="project-header">
                                        <span>{project.name}</span>
                                        <div>
                                            <button
                                                className="edit-button"
                                                onClick={() => {
                                                    setEditingProjectId(project._id);
                                                    setEditProjectName(project.name);
                                                    setEditProjectDescription(project.description);
                                                }}
                                            >Edit</button>
                                            <button
                                                onClick={() => handleDeleteProject(project._id)}
                                                className="delete-button"
                                            >Delete</button>
                                        </div>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="muted-text">No projects found.</p>
                )}
            </div>
        </div>
    );
}

//This line makes the component available to use in App.jsx
export default DashboardPage;