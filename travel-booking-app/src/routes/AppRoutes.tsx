import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "../pages/Login/LoginPage";
//import HomePage from "../pages/HomePage";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        {/*<Route path="/home" element={<HomePage />} />*/}
      </Routes>
    </Router>
  );
}
