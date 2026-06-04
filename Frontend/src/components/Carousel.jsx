import React from "react";

function Carousel() {
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1200&auto=format&fit=crop&q=80",
      title: "Modern Tractors & Harvesters",
      desc: "Rent premium high-performance machinery at verified daily rates."
    },
    {
      img: "https://images.unsplash.com/photo-1605000797499-95a51c7769ae?w=1200&auto=format&fit=crop&q=80",
      title: "Smart Irrigation Tools",
      desc: "Maximize crop yield with next-generation watering technology."
    }
  ];

  return (
    <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
      <div className="carousel-inner">
        {slides.map((slide, idx) => (
          <div className={`carousel-item ${idx === 0 ? 'active' : ''}`} key={idx} style={{ height: "480px" }}>
            <div className="position-absolute w-100 h-100 bg-dark bg-opacity-40 z-1"></div>
            <img src={slide.img} className="d-block w-100 h-100 object-fit-cover" alt={slide.title} />
            <div className="carousel-caption d-flex flex-column h-100 justify-content-center align-items-start text-start z-2 pb-5" style={{ maxWidth: '600px' }}>
              <span className="badge bg-success px-3 py-2 rounded-pill mb-3 text-uppercase tracking-wider fw-bold">Verified Fleet</span>
              <h1 className="display-4 fw-extrabold text-white mb-3 text-shadow">{slide.title}</h1>
              <p className="lead text-white-50 mb-4">{slide.desc}</p>
              <button className="btn btn-success btn-lg px-4 rounded-pill shadow">Explore Fleet</button>
            </div>
          </div>
        ))}
      </div>
      <button className="carousel-control-prev z-3" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next z-3" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Carousel;