import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const getNavLinkClass = (path) => {
    const baseClass = "nav-link fw-semibold px-3 position-relative transition-all";
    return location.pathname === path 
      ? `${baseClass} text-success active-nav-link` 
      : `${baseClass} text-secondary hover-success`;
  };
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">
        {/* <Link className="navbar-brand fw-extrabold text-success fs-4 d-flex align-items-center" to="/">
          <span className="bg-success text-white px-2 py-1 rounded me-2">Agro</span>Rent
        </Link> */}
<Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
  <span className="me-2">🌾</span>
  <span style={{ color: "#198754" }}>Agro</span>
  <span style={{ color: "#212529" }}>Rent</span>
</Link>
        {/* Dynamic Bootstrap responsive burger button */}
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3"
style={{ color: "#495057" }} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3"
style={{ color: "#495057" }} to="/rentals">Rentals</Link>
            </li>
            <li className="nav-item">
  <Link className="nav-link fw-semibold px-3" to="/about">
    About
  </Link>
</li>

<li className="nav-item">
              <Link className={getNavLinkClass("/purchase")} to="/purchase">
                Purchase
              </Link>
            </li>

            {!user ? (
              <>
                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-outline-success rounded-pill px-4" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-success px-4 rounded-pill fw-semibold" to="/signup">Signup</Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <div className="d-flex align-items-center bg-light px-3 py-1.5 rounded-pill border">
                    <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: '24px', height: '24px', fontSize: '12px'}}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-dark fw-medium small">Hello, {user.name}</span>
                  </div>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger btn-sm px-3 rounded-pill ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;