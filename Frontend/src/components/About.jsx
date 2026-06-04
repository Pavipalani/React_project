import React from "react";

function About() {
  return (
    <div className="row align-items-center g-5">
      <div className="col-lg-6 position-relative">
        <div className="position-absolute bg-success rounded-4 opacity-10 w-100 h-100 top-0 start-0 z-0" style={{transform: 'translate(-15px, -15px)'}}></div>
        <img
          src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&auto=format&fit=crop&q=80"
          className="img-fluid rounded-4 shadow position-relative z-1 object-fit-cover w-100"
          style={{ maxHeight: '380px' }}
          alt="Modern Farming Technology"
        />
      </div>

      <div className="col-lg-6">
        <span className="text-success text-uppercase fw-bold tracking-wider small d-block mb-2">Empowering Farmers</span>
        <h2 className="fw-extrabold display-6 mb-3 text-dark">Revolutionizing Agriculture Logistics</h2>
        <p className="text-muted leading-relaxed mb-4">
          We bridge the gap between high-end modern tech machinery and farmers. Our full-stack open architecture allows seamless micro-rentals of verified tools to maximize optimization and overall crop production yields nationwide.
        </p>
        <div className="d-flex gap-4 mb-4 border-start border-success border-3 ps-3">
          <div>
            <h4 className="fw-bold text-success mb-0">15k+</h4>
            <small className="text-muted">Active Rentals</small>
          </div>
          <div>
            <h4 className="fw-bold text-success mb-0">99%</h4>
            <small className="text-muted">Uptime Guarantee</small>
          </div>
        </div>
        <button className="btn btn-dark px-4 py-2 rounded-pill fw-medium shadow-sm">
          Our Vision & Story
        </button>
      </div>
    </div>
  );
}

export default About;