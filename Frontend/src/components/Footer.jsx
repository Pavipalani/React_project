// import React from "react";
// import { Link } from "react-router-dom";

// function Footer() {

//   return (
//       <footer className="bg-dark text-white pt-5 mt-5">
//          <div className="mt-4">
//     <div className="container py-3">
//       <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
//         <div className="text-muted small">
//           &copy; {new Date().getFullYear()} <span className="text-white fw-medium">AgroRent</span>. All Rights Reserved.
//         </div>
//         <div className="d-flex gap-4 small">
//           <Link to="/" className="text-white-50 text-decoration-none hover-white">Privacy Policy</Link>
//           <Link to="/" className="text-white-50 text-decoration-none hover-white">Terms of Service</Link>
//           <Link to="/rentals" className="text-white-50 text-decoration-none hover-white">Support</Link>
//         </div>
//       </div>
//     </div>
//     </div>
//     </footer>
//   );
// }

// export default Footer;

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-md-4">
            <h3 className="fw-bold text-success">🌾 AgroRent</h3>
            <p className="text-white-50">
              Connecting farmers with modern agricultural machinery through
              an easy and affordable rental platform.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
              <li><Link to="/about" className="text-white-50 text-decoration-none">About</Link></li>
              <li><Link to="/rentals" className="text-white-50 text-decoration-none">Rentals</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Services</h6>
            <ul className="list-unstyled text-white-50">
              <li>🚜 Tractor Rentals</li>
              <li>🌱 Planting Equipment</li>
              <li>🌾 Harvesting Tools</li>
              <li>🔧 Machinery Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="text-white-50 mb-1">📧 support@agrorent.com</p>
            <p className="text-white-50 mb-1">📞 +91 98765 43210</p>
            <p className="text-white-50">📍 Chennai, India</p>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center text-white-50 small">
          © {new Date().getFullYear()} AgroRent. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;