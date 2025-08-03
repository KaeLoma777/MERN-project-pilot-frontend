import { Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
//import ProjectPage from "./pages/ProjectPage.jsx";
//import PageNotFound from "./pages/PageNotFound.jsx";
//import NavBar from "./components/Navbar.jsx";
import "./App.css";
function App() {
  return (
    <>
     {/*<NavBar /> */ }
      <Routes>
        <Route path="/" element={<LoginPage />} /> 
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} /> 
        <Route path="/dashboard" element={<DashboardPage />} /> 
        {/*<Route path="/projects/:projectid" element={<ProjectPage />} /> */}
        {/*<Route path="*" element={<PageNotFound/>}/> */}
      </Routes>
    </>
  );
}

export default App;

