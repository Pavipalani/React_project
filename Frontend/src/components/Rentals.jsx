import React from "react";
import EquipmentCard from "./EquipmentCard";
import equipmentData from "./equipmentData";

function Rentals() {
  return (
    <section className="py-5 bg-light min-h-screen">
      <div className="container py-2">

        {/* Marketplace Section Typography Header */}
        <div className="text-center mb-5">
          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill uppercase tracking-wider small fw-bold mb-2">
            Marketplace
          </span>
          <h2 className="fw-black display-5 text-dark tracking-tight mt-1 mb-2">
            Available Machinery Fleet
          </h2>
          <div className="mx-auto bg-success rounded" style={{ width: "60px", height: "4px" }}></div>
          <p className="text-muted mx-auto mt-3 fs-6" style={{ maxWidth: "550px" }}>
            Find high-performance farming equipment listed by verified owners near your region.
          </p>
        </div>

        {/* Grid Container Setup */}
        <div className="row g-4 row-gap-4 justify-content-start">
          {equipmentData.map((item) => (
            <div className="col-12 col-sm-6 col-md-4" key={item.id}>
              <EquipmentCard item={item} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Rentals;