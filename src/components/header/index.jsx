import { NavLink, useNavigate } from 'react-router-dom';
import './index.css';
import { CiLogout } from "react-icons/ci";
import Cookies from 'js-cookie';
import { useState } from 'react';

const Header = () => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogoutClick = () => {
    setShowConfirm(true); // open modal
  };

  const confirmLogout = () => {
    Cookies.remove("myToken");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark my-navbar">
        <div className="container-fluid">

          {/* Left - Logo */}
          <NavLink className="navbar-brand" to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="Logo"
              className="jobby-logo"
            />
          </NavLink>

          {/* Hamburger Toggler (mobile) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible Menu */}
          <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
            {/* Center - Links */}
            <ul className="navbar-nav mx-auto">
              <li className="nav-item me-3">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active-link" : "nav-link"
                  }
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item me-3">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active-link" : "nav-link"
                  }
                  to="/jobs"
                >
                  Jobs
                </NavLink>
              </li>
            </ul>

            {/* Right - Logout */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <button
                  className="btn btn-primary d-flex align-items-center"
                  onClick={handleLogoutClick}
                >
                  <CiLogout className="me-1" /> Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Bootstrap Modal */}
      {showConfirm && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Logout</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to logout?</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  onClick={confirmLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
