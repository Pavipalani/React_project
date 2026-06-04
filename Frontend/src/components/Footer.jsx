import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
        <div className="text-muted small">
          &copy; {new Date().getFullYear()} <span className="text-white fw-medium">AgroRent</span>. All Rights Reserved.
        </div>
        <div className="d-flex gap-4 small">
          <Link to="/" className="text-white-50 text-decoration-none hover-white">Privacy Policy</Link>
          <Link to="/" className="text-white-50 text-decoration-none hover-white">Terms of Service</Link>
          <Link to="/rentals" className="text-white-50 text-decoration-none hover-white">Support</Link>
        </div>
      </div>
    </div>
  );
}

export default Footer;