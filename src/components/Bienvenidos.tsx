import React from 'react';

export const Bienvenidos: React.FC = () => {
  return (
    <section className="py-5 bg-white position-relative overflow-hidden">
      {/* Decorative background circle graphics */}
      <div
        className="position-absolute top-0 start-0 translate-middle-x rounded-circle opacity-20 pointer-events-none"
        style={{
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(248,187,208,0.8) 0%, rgba(255,255,255,0) 70%)',
        }}
      ></div>

      <div className="container py-4">
        <div className="row align-items-center g-5">
          {/* Text Content */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-rosa-pastel-light text-rosa-intenso fw-semibold mb-3">
              <i className="fa-solid fa-heart"></i>
              <span className="small text-uppercase">Bienvenidos a nuestra tienda</span>
            </div>

            <h2 className="display-5 fw-bold mb-4 text-dark font-heading">
              Creamos momentos <span className="text-rosa-intenso font-logo display-4">inolvidables</span> y llenos de ternura
            </h2>

            <p className="lead text-secondary mb-4">
              En <strong>MARCH'S COSAS LINDAS</strong> creemos firmemente que un regalo no es solo un objeto, sino un abrazo cargado de sentimientos, sorpresas y sonrisas.
            </p>

            <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
              Nos especializamos en convertir tus emociones en experiencias tangibles. Desde majestuosos ramos de rosas frescas y peluches ultra abrazables, hasta cajas sorpresa interactivas, arreglos personalizados y desayunos sorpresa gourmet. Diseñamos cada regalo a mano con delicadeza, empaques de alta distinción y un toque de magia dorada.
            </p>

            <div className="row g-3 mb-4">
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-gris-claro border border-light">
                  <div className="bg-white p-3 rounded-circle text-rosa-intenso shadow-sm fs-4">
                    <i className="fa-solid fa-gift"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">100% Personalizado</h6>
                    <span className="small text-muted">A tu gusto exacto</span>
                  </div>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-gris-claro border border-light">
                  <div className="bg-white p-3 rounded-circle text-dorado shadow-sm fs-4">
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Empaque Premium</h6>
                    <span className="small text-muted">Con lazos y tarjeta</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Grid Collage */}
          <div className="col-lg-6" data-aos="fade-left">
            <div className="position-relative">
              <div className="row g-3">
                <div className="col-6">
                  <img
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
                    alt="Rosa preservada en cúpula"
                    className="img-fluid rounded-4 shadow-lg object-fit-cover w-100"
                    style={{ height: '240px' }}
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600&q=80"
                    alt="Peluche amoroso"
                    className="img-fluid rounded-4 shadow-lg object-fit-cover w-100 mt-3"
                    style={{ height: '200px' }}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="col-6 pt-4">
                  <img
                    src="https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80"
                    alt="Arreglo floral"
                    className="img-fluid rounded-4 shadow-lg object-fit-cover w-100"
                    style={{ height: '200px' }}
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80"
                    alt="Detalles y chocolates"
                    className="img-fluid rounded-4 shadow-lg object-fit-cover w-100 mt-3"
                    style={{ height: '240px' }}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Floating Badge overlay */}
              <div
                className="position-absolute top-50 start-50 translate-middle bg-white p-4 rounded-4 shadow-lg text-center border border-warning"
                style={{ zIndex: 10, maxWidth: '220px' }}
              >
                <i className="fa-solid fa-crown text-dorado fs-2 mb-2"></i>
                <h5 className="fw-bold mb-1 font-heading text-dark">Garantía de Alegría</h5>
                <p className="small text-muted mb-0">Detalles que dejan huella en el corazón</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
