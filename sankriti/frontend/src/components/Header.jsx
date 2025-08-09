import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link to="/" className="navbar-brand">
        Sankrithi
      </Link>
      <nav className="ms-auto">
        <ul className="navbar-nav d-flex flex-row gap-3 align-items-center">
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/login"
              className="btn btn-outline-light rounded-pill px-4 fw-semibold"
            >
              Login
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/signup"
              className="btn btn-light text-dark rounded-pill px-4 fw-semibold"
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
