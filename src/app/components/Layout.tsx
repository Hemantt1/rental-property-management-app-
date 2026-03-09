import React from 'react';
import { Outlet } from 'react-router';
import { Navbar } from './Navbar';

export const Layout: React.FC = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-fill">
        <Outlet />
      </main>
      <footer className="bg-dark text-white py-4 mt-auto">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3 mb-md-0">
              <h5>RentalHub</h5>
              <p className="small text-muted">
                Your trusted platform for finding and listing rental properties.
              </p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h6>Quick Links</h6>
              <ul className="list-unstyled small">
                <li><a href="/" className="text-white-50 text-decoration-none">Home</a></li>
                <li><a href="/properties" className="text-white-50 text-decoration-none">Properties</a></li>
                <li><a href="/login" className="text-white-50 text-decoration-none">Login</a></li>
                <li><a href="/register" className="text-white-50 text-decoration-none">Register</a></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h6>Contact</h6>
              <p className="small text-muted mb-0">
                Email: info@rentalhub.com<br />
                Phone: (555) 123-4567
              </p>
            </div>
          </div>
          <hr className="bg-secondary" />
          <div className="text-center small text-muted">
            &copy; 2026 RentalHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
