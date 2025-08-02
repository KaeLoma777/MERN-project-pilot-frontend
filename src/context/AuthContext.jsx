import axios from 'axios';
import { createContext,
         useContext, 
         useState,
         useEffect,
} from 'react';

//This line creates the context so we can share auth info (like user or token) throughout the app
const AuthContext = createContext();

//This line is a function that will wrap around our entire app so any component can access auth stuff
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null); //keeps track of the current user
    const[token, setToken] = useState(() => localStorage.getItem('token')); //grabs token from the browser if there's any

    //Every time the token changes, we run this useEffect
    useEffect(() => {
        if (token) {
            //if we have a token, we save it to the localStorage
            localStorage.setItem('token', token);
        } else {
            //if not, we clear it (like on logout)
            localStorage.removeItem('token');
        }
    }, [token]);

    //This line is out logout function that resets everything
    const logout = () => {
        setUser(null); //erases user's data (name or email) when they logout
        setToken(null) //erases user's token (digital key) when they logout
    };

    //This useEffect runs just once when the app first loads
    //It checks if there's a saved user/token in localStorage and restores them
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
            setToken(storedUser.token);
        }
    }, [token]);

    //This object holds everything we want to share with the rest of the app
    const value = {user, setUser, token, setToken, logout,
    };

    //This line returns the actuall wrapper for the rest of the app
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
};

//This line exports the context so other files can use it
export default AuthContext;



