import React from 'react';
import { advantagesData } from '../data/advantages';

export const Ventajas: React.FC = () => {
  return (
    <section className="py-5 bg-white border-top border-bottom border-light">
      <div className="container py-4">
        {/* Title */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-golden mb-2 px-3 py-2 text-uppercase">
            <i className="fa-solid fa-crown me-1"></i> Por qué elegirnos
          </span>
          <h2 className="display-5 font-heading fw-bold text-dark section-title">
            Ventajas de comprar en <span className="text-rosa-intenso font-logo">March's</span>
          </h2>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            Nos esmeramos en brindarte la mejor experiencia, seguridad y satisfacción en cada pedido.
          </p>
        </div>

        {/* Advantages 5 Grid */}
        <div className="row g-4 justify-content-center">
          {advantagesData.map((adv, idx) => (
            <div
              key={adv.id}
              className="col-lg-4 col-md-6"
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
            >
              <div className="card h-100 p-4 border-0 rounded-4 bg-gris-claro card-hover shadow-sm transition">
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="p-3 rounded-circle text-white d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, var(--rosa-intenso) 0%, #D81B60 100%)',
                    }}
                  >
                    <i className={`fa-solid ${adv.iconClass} fs-4`}></i>
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-2 font-heading">{adv.title}</h5>
                    <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>
                      {adv.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
