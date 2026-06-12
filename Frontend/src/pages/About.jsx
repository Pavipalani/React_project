import React from "react";
import Nav from "../components/Navbar";
import Foot from "../components/Footer";

function About() {
return ( 
    <>
<Nav/>
<div className="container py-5">

  {/* Hero Section */}
  <div className="text-center mb-5">
    <h1 className="fw-bold display-5 text-success">About AgroRent</h1>
    <p className="lead text-muted">
      Making modern farming equipment accessible, affordable, and convenient.
    </p>
  </div>

  {/* Main Content */}
  <div className="row align-items-center g-5">
    <div className="col-lg-6">
      <img
        src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=80"
        alt="Agriculture"
        className="img-fluid rounded-4 shadow"
      />
    </div>

    <div className="col-lg-6">
      <h2 className="fw-bold mb-3">Who We Are</h2>
      <p className="text-muted">
        AgroRent is a digital platform that connects farmers with modern
        agricultural machinery through a simple rental system. Instead of
        purchasing expensive equipment, farmers can rent machinery whenever
        they need it, reducing costs and improving productivity.
      </p>

      <p className="text-muted">
        Our goal is to help farmers access the latest farming technology,
        improve efficiency, and increase crop yields without large upfront
        investments.
      </p>
    </div>
  </div>

  {/* Features */}
  <div className="row text-center mt-5 g-4">
    <div className="col-md-4">
      <div className="p-4 border rounded-4 h-100 shadow-sm">
        <h3 className="text-success fw-bold">🚜</h3>
        <h5>Equipment Rentals</h5>
        <p className="text-muted">
          Access tractors, harvesters, and modern farming tools on demand.
        </p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="p-4 border rounded-4 h-100 shadow-sm">
        <h3 className="text-success fw-bold">🌱</h3>
        <h5>Affordable Farming</h5>
        <p className="text-muted">
          Reduce costs by renting machinery instead of purchasing it.
        </p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="p-4 border rounded-4 h-100 shadow-sm">
        <h3 className="text-success fw-bold">📈</h3>
        <h5>Higher Productivity</h5>
        <p className="text-muted">
          Improve farming efficiency with access to modern equipment.
        </p>
      </div>
    </div>
  </div>

</div>
<Foot />
</>


);
}

export default About;
