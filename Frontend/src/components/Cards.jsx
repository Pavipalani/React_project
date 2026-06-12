import React from "react";

function Cards() {
  const categories = [
    { 
      title: "Heavy Machinery", 
      desc: "Tractors, combine harvesters, and tilling machines from top brands.", 
      img: "https://images.unsplash.com/photo-1627920769541-daa658ed6b59?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      title: "Sowing & Planting", 
      desc: "Precision seed drills, row planters, and automated transplanting rigs.", 
      img: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      title: "Harvesting Tools", 
      desc: "Efficient crop cutting, processing, and handling attachments.", 
      img: "https://plus.unsplash.com/premium_photo-1661879923091-a228184f8bfb?q=80&w=955&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    }
  ];

  return (
      <section className="bg-light rounded-5 py-3 shadow-sm">
        <div className="my-4">
    <div className="row g-4">
      {categories.map((cat, idx) => (
        <div className="col-md-4" key={idx}>
          <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            <div style={{ height: "200px", overflow: "hidden" }}>
              <img src={cat.img} className="card-img-top w-100 h-100 object-fit-cover" alt={cat.title} />
            </div>
            <div className="card-body p-4 d-flex flex-column">
              <h5 className="card-title fw-bold text-dark mb-2">{cat.title}</h5>
              <p className="card-text text-muted small flex-grow-1">{cat.desc}</p>
              <button className="btn btn-outline-success w-100 rounded-pill mt-3 fw-medium">
                View Category
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
    </section>
    
    
  );
}

export default Cards;