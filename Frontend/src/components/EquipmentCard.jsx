import React from "react";

function EquipmentCard({ item }) {
  return (
    <div 
      className="card border border-light-subtle shadow-sm rounded-4 bg-white overflow-hidden d-flex flex-column"
      style={{ width: "100%", height: "480px" }} /* FORCE every card to be EXACTLY 480px tall */
    >
      
      {/* 1. Image Block - Fixed at exactly 200px */}
      <div className="position-relative w-100" style={{ height: "200px", minHeight: "200px" }}>
        <img
          src={item.image}
          className="w-100 h-100 object-cover"
          alt={item.name}
        />
        <span className="badge bg-dark bg-opacity-75 text-white position-absolute top-3 start-3 px-2.5 py-1.5 rounded-2 small fw-semibold">
          📍 {item.location}
        </span>
      </div>

      {/* 2. Content Block - Fills out the remaining 280px uniformly */}
      <div className="card-body p-4 d-flex flex-column justify-content-between flex-grow-1">
        
        {/* Context Content area */}
        <div>
          <h5 className="fw-bold text-dark mb-2 lh-sm text-truncate" title={item.name}>
            {item.name}
          </h5>
          <p className="text-secondary small mb-0 lh-base" style={{ height: "44px", overflow: "hidden" }}>
            {item.description}
          </p>
        </div>

        {/* Pricing Area Container */}
        <div className="bg-light rounded-3 p-2 px-3 my-2 d-flex align-items-center justify-content-between border border-light-subtle">
          <span className="text-muted small fw-medium">Rate per day</span>
          <span className="text-success fw-bold fs-5">
            ₹{item.price}<span className="fs-6 text-muted fw-normal">/day</span>
          </span>
        </div>

        {/* Action Buttons Footer Block - Locked perfectly at the bottom */}
        <div className="row g-2 pt-1 mt-auto">
          <div className="col-6">
            <button className="btn btn-success w-100 py-2 fw-bold rounded-3 text-nowrap shadow-sm border-0 small">
              Rent Now
            </button>
          </div>
          <div className="col-6">
            <button className="btn btn-outline-secondary w-100 py-2 rounded-3 text-nowrap border-light-subtle text-dark small">
              View Details
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default EquipmentCard;