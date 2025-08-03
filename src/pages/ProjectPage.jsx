//This page shows details for on specific project
import { useContext, useState, useEffect } from "react"; //this lets us use state, fetch during loading, and access auth
import { useParams } from "react-router-dom"; //this lets us grab the project ID from the URL
import AuthContext from "../context/AuthContext.jsx"; //we'll need the token for secure API calls

function ProjectPage() {
    //This gives us the project ID from the URL (ex. /projects/jstdoit23)
    const {projectid} = useParams();

    //We will need the user's token to make secure API calls
    const {token} = useContext(AuthContext);

    //This is the local state that stores the project info
    const [project, setProject] = useState(null);

    //This tracks to see if the project data is loading
    const [loading, setLoading] = useState(true);

    //This tracks if an error occurs
    const [error, setError] = useState(null);
    //useParams() lets us pull projectid from the route like /projects/jstdoit23
//token come from context and is need to fetch secure data
//useState is used to track: project (where we store the data), loading (true while waiting for the API to load), error (pops up if something goes wrong)

    //This defines an async function to fetch the project data
    useEffect(() => {
        const fetchProject = async () => {
            setLoading(true);
            try {
                const res = await fetch(`http://localhost:5000/api/projects/${projectid}`, {
                    headers: {
                        Authorization: `Bearer ${token}`, //Uses JWT token for authorization
                    },
                });
                if (!res.ok) {
                    throw new Error("Failed to fetch project");
                }

                const data = await res.json();
                setProject(data); //this saves the project data into state
                setLoading(false); //Stops the loading spinner
            } catch (err) {
                console.error("Error fetching project:", err);
                setError(err.message); //This saves the error message
                setLoading(false); //stops the loading spinner
            }
        };
        if (token) {
            fetchProject(); //this calls the async function only if we have a token
        }
    }, [projectid, token]);

    return (
        <div className="project-page-container">
            <div className="project-box">
            {loading && <p className="muted-text">Loading project...</p>} {/*this will show if the project is still loading */}
            {error && <p className="error-text">Error: {error}</p>} {/* this shows if there was an error during fetch */}
            {project && ( /*this shows if fetching the project was successful */
                <>
                <h2 className="project-title">{project.name}</h2> {/* this displays the project title */}
                <p className="project-description">{project.description}</p> {/* this displays the project description */}
                </>
            )}
            </div>
        </div>
    );

};

export default ProjectPage;



