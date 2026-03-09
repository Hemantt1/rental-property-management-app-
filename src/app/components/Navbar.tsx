import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { Home, PlusCircle, User, LogOut, Shield } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <Home className="me-2" size={24} style={{ verticalAlign: 'middle' }} />
          RentalHub
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/properties">
                Properties
              </Link>
            </li>
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/add-property">
                    <PlusCircle size={18} style={{ verticalAlign: 'middle' }} className="me-1" />
                    Add Property
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to={isAdmin ? '/admin/dashboard' : '/dashboard'}>
                    {isAdmin ? (
                      <>
                        <Shield size={18} style={{ verticalAlign: 'middle' }} className="me-1" />
                        Admin
                      </>
                    ) : (
                      <>
                        <User size={18} style={{ verticalAlign: 'middle' }} className="me-1" />
                        Dashboard
                      </>
                    )}
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="nav-link btn btn-link" onClick={handleLogout}>
                    <LogOut size={18} style={{ verticalAlign: 'middle' }} className="me-1" />
                    Logout
                  </button>
                </li>
                <li className="nav-item">
                  <span className="nav-link">
                    <User size={18} style={{ verticalAlign: 'middle' }} className="me-1" />
                    {user?.name}
                  </span>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
