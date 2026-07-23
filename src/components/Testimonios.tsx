import React, { useState } from 'react';
import { testimonialsData } from '../data/testimonials';

export const Testimonios: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="py-5 bg-rosa-pastel-light position-relative overflow-hidden">
      <div className="container py-4">
        {/* Title Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-category mb-2 px-3 py-2 text-uppercase">
            <i className="fa-solid fa-heart me-1"></i> Clientes Felices
          </span>
          <h2 className="display-5 font-heading fw-bold text-dark section-title">
            Lo que dicen <span className="text-rosa-intenso">Nuestros Clientes</span>
          </h2>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            La sonrisa de quienes reciben nuestros regalos es nuestra mayor satisfacción.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="row justify-content-center" data-aos="zoom-in">
          <div className="col-lg-9 col-xl-8">
            <div className="card border-0 rounded-4 shadow-lg p-4 p-md-5 bg-white position-relative">
              {/* Quote icon background ornament */}
              <div
                className="position-absolute top-0 end-0 m-4 text-rosa-pastel opacity-30 d-none d-sm-block"
                style={{ fontSize: '5rem', lineHeight: 1 }}
              >
                <i className="fa-solid fa-quote-right"></i>
              </div>

              <div className="row align-items-center g-4">
                {/* Avatar Column */}
                <div className="col-md-4 text-center">
                  <div className="position-relative d-inline-block">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className="rounded-circle img-thumbnail shadow-md object-fit-cover"
                      style={{ width: '130px', height: '130px', borderWidth: '4px', borderColor: 'var(--rosa-pastel)' }}
                      referrerPolicy="no-referrer"
                    />
                    <span className="position-absolute bottom-0 end-0 bg-warning text-dark p-2 rounded-circle shadow-sm">
                      <i className="fa-solid fa-star fs-6"></i>
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mt-3 mb-1 font-heading">{currentTestimonial.name}</h5>
                  <span className="badge bg-rosa-pastel text-rosa-intenso fw-semibold mb-2">
                    {currentTestimonial.occasion}
                  </span>
                  
                  {/* Star Rating */}
                  <div className="text-warning small d-flex justify-content-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star"></i>
                    ))}
                  </div>
                </div>

                {/* Comment Column */}
                <div className="col-md-8">
                  <p className="fs-5 text-dark italic mb-4" style={{ fontStyle: 'italic', lineHeight: '1.7' }}>
                    "{currentTestimonial.comment}"
                  </p>

                  <div className="d-flex align-items-center justify-content-between pt-3 border-top">
                    <span className="small text-muted">
                      <i className="fa-regular fa-clock me-1"></i> {currentTestimonial.date}
                    </span>

                    {/* Controls */}
                    <div className="d-flex gap-2">
                      <button
                        onClick={handlePrev}
                        className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
                        style={{ width: '42px', height: '42px' }}
                        aria-label="Anterior testimonio"
                      >
                        <i className="fa-solid fa-chevron-left"></i>
                      </button>
                      <button
                        onClick={handleNext}
                        className="btn btn-rosa-intenso text-white rounded-circle p-2 d-flex align-items-center justify-content-center bg-rosa-intenso"
                        style={{ width: '42px', height: '42px' }}
                        aria-label="Siguiente testimonio"
                      >
                        <i className="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dots indicator */}
              <div className="d-flex justify-content-center gap-2 mt-4 pt-2">
                {testimonialsData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`border-0 rounded-pill transition ${
                      currentIndex === idx ? 'bg-rosa-intenso' : 'bg-secondary opacity-30'
                    }`}
                    style={{
                      width: currentIndex === idx ? '28px' : '10px',
                      height: '10px',
                      cursor: 'pointer',
                    }}
                    aria-label={`Testimonio ${idx + 1}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
