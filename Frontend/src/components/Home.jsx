import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Carousel from './Carousel';
import Cards from './Cards';
import About from './About';
import Footer from './Footer';

function Home() {
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="d-flex flex-column min-h-screen bg-white text-dark">
      
      {/* 1. Header Layer */}
      <header className="sticky-top bg-white border-bottom border-light-subtle">
        <Navbar user={user} />
      </header>

      <main className="flex-grow-1">
        
        {/* 2. Hero Slider Showcase Section */}
        <section className="w-100 bg-dark overflow-hidden">
          <Carousel />
        </section>

        {/* 3. Operational Highlights Metric Banner */}
        <section className="py-4 bg-success text-white border-bottom border-light-subtle">
          <div className="container">
            <div className="row text-center g-3 fw-medium">
              <div className="col-4 border-end border-white border-opacity-25">
                <span className="fs-4 d-block fw-bold">10k+</span>
                <span className="small text-white-50">Verified Machinery</span>
              </div>
              <div className="col-4 border-end border-white border-opacity-25">
                <span className="fs-4 d-block fw-bold">99%</span>
                <span className="small text-white-50">Uptime Guarantee</span>
              </div>
              <div className="col-4">
                <span className="fs-4 d-block fw-bold">₹0</span>
                <span className="small text-white-50">Hidden Deposit Costs</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Core Features Component Layer */}
        <section className="py-5 my-3">
          <Cards />
        </section>

        {/* 5. Minimalist "How It Works" Flow System */}
        <section className="py-5 bg-light border-top border-bottom border-light-subtle">
          <div className="container py-3">
            <div className="text-center mb-5">
              <span className="text-success text-uppercase fw-bold tracking-widest font-monospace small">Process</span>
              <h3 className="fw-bold mt-1 text-dark">Three Simple Steps To Rent</h3>
            </div>
            
            <div className="row g-4 text-center">
              <div className="col-12 col-md-4">
                <div className="p-3">
                  <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold" style={{ width: '50px', height: '50px' }}>1</div>
                  <h5 className="fw-bold">Select Machinery</h5>
                  <p className="text-muted small px-3">Browse our verified fleets and choose the exact model for your cultivation layout needs.</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3">
                  <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold" style={{ width: '50px', height: '50px' }}>2</div>
                  <h5 className="fw-bold">Pick Your Dates</h5>
                  <p className="text-muted small px-3">Choose localized logistical timelines and secure micro-insurance matching terms easily.</p>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3">
                  <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold" style={{ width: '50px', height: '50px' }}>3</div>
                  <h5 className="fw-bold">Instant Field Delivery</h5>
                  <p className="text-muted small px-3">The verified agricultural machine gets dropped straight to your geolocated farming coordinate points.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contextual Profile / "About Us" Section Layer */}
        <section className="py-5 bg-white">
          <About />
        </section>

        {/* 7. Conversion Call-To-Action Block */}
        <section className="py-5 bg-dark text-white text-center position-relative overflow-hidden">
          <div className="container py-4 position-relative z-1">
            <h2 className="display-6 fw-bold text-white mb-2">Ready to optimize your harvest cycle?</h2>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '500px' }}>Join thousand of agricultural enterprises utilizing modular digital fleet configurations today.</p>
            <Link to="/rentals" className="btn btn-success btn-lg px-4 py-2.5 rounded-3 fw-bold shadow-sm transition">
              Browse Available Fleets &rarr;
            </Link>
          </div>
        </section>

      </main>

      {/* 8. Footer Footer Base Layer */}
      <Footer />
    </div>
  );
}

export default Home;