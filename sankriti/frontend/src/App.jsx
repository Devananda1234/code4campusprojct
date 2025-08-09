import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import CulturalEvents from "./components/CulturalEvents";
import TechnicalEvents from "./components/TechnicalEvents";
import WorkshopsEvents from "./components/WorkshopsEvents";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";

function App() {
  return (
    <>
      <header className="d-flex justify-content-between align-items-center p-3 bg-dark text-white">
        <Link to="/" className="h4 text-decoration-none text-white">
          Sankrithi
        </Link>
        <div>
          <Link to="/login" className="btn btn-outline-light me-3 login-btn">
            Login
          </Link>
          <Link to="/signup" className="btn btn-outline-light login-btn">
            Sign Up
          </Link>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/events/cultural" element={<CulturalEvents />} />
        <Route path="/events/technical" element={<TechnicalEvents />} />
        <Route path="/events/workshops" element={<WorkshopsEvents />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* Inline styles for header buttons */}
      <style>{`
        .login-btn {
          border-radius: 30px;
          padding: 0.4rem 1.5rem;
          font-weight: 600;
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .login-btn:hover {
          background-color: white !important;
          color: #007bff !important;
        }
      `}</style>
    </>
  );
}

export default App;
