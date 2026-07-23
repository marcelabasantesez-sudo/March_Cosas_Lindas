import React, { useState } from 'react';
import { ContactFormData } from '../types';

export const ContactoView: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    nombre: '',
    correo: '',
    telefono: '',
    mensaje: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        nombre: '',
        correo: '',
        telefono: '',
        mensaje: '',
      });
    }, 1000);
  };

  return (
    <section className="py-5 bg-gris-claro min-vh-100" style={{ paddingTop: '100px' }}>
      <div className="container py-4">
        {/* Title Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-category mb-2 px-3 py-2 text-uppercase">
            <i className="fa-solid fa-headset me-1"></i> Contáctanos
          </span>
          <h1 className="display-4 font-heading fw-bold text-dark section-title">
            Estamos para <span className="text-rosa-intenso font-logo">Atenderte</span>
          </h1>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            ¿Tienes alguna consulta especial o deseas asesoramiento para tu regalo? Escríbenos o visítanos.
          </p>
        </div>

        <div className="row g-5">
          {/* Contact Details Card */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border border-rosa-pastel h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="fw-bold text-dark font-heading mb-4 border-bottom pb-3">
                  Información de <span className="text-rosa-intenso">Contacto</span>
                </h3>

                {/* Info Items */}
                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-rosa-pastel-light text-rosa-intenso rounded-circle flex-shrink-0 fs-5">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Dirección</h6>
                    <p className="text-muted mb-0 small">
                      Avda. Juan Félix Proaño y Valeta
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-rosa-pastel-light text-rosa-intenso rounded-circle flex-shrink-0 fs-5">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Teléfono / WhatsApp</h6>
                    <p className="text-muted mb-0 small">
                      <a href="tel:+593996360611" className="text-rosa-intenso fw-bold text-decoration-none">0996360611</a>
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-rosa-pastel-light text-rosa-intenso rounded-circle flex-shrink-0 fs-5">
                    <i className="fa-brands fa-whatsapp"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">WhatsApp Directo</h6>
                    <a
                      href="https://wa.me/593996360611?text=¡Hola!%20Quiero%20hacer%20una%20consulta%20sobre%20sus%20regalos."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rosa-intenso fw-bold text-decoration-none small hover-underline d-inline-flex align-items-center gap-1"
                    >
                      <span>Iniciar chat en vivo</span>
                      <i className="fa-solid fa-arrow-up-right-from-square extra-small"></i>
                    </a>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-rosa-pastel-light text-rosa-intenso rounded-circle flex-shrink-0 fs-5">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Correo Electrónico</h6>
                    <p className="text-muted mb-0 small">
                      contacto@marchscosaslindas.com<br />
                      pedidos@marchscosaslindas.com
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-rosa-pastel-light text-rosa-intenso rounded-circle flex-shrink-0 fs-5">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Horarios de Atención</h6>
                    <p className="text-muted mb-0 small">
                      Lunes a Sábado: 8:00 AM - 8:00 PM<br />
                      Domingos y Feriados: 9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Social networks */}
              <div className="pt-4 border-top">
                <h6 className="fw-bold text-dark mb-3">Síguenos en Redes Sociales</h6>
                <div className="d-flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ width: '42px', height: '42px' }}
                    aria-label="Facebook"
                  >
                    <i className="fa-brands fa-facebook-f text-primary fs-5"></i>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ width: '42px', height: '42px' }}
                    aria-label="Instagram"
                  >
                    <i className="fa-brands fa-instagram text-danger fs-5"></i>
                  </a>

                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ width: '42px', height: '42px' }}
                    aria-label="TikTok"
                  >
                    <i className="fa-brands fa-tiktok text-dark fs-5"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form and Google Maps */}
          <div className="col-lg-7" data-aos="fade-left">
            {/* Form Box */}
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border border-rosa-pastel mb-4">
              <h3 className="fw-bold text-dark font-heading mb-2">
                Envíanos un <span className="text-rosa-intenso">Mensaje</span>
              </h3>
              <p className="text-muted small mb-4">
                Completa el siguiente formulario y nos pondremos en contacto contigo a la brevedad.
              </p>

              {submitted && (
                <div className="alert alert-success rounded-4 border-0 p-4 mb-4 d-flex align-items-center gap-3">
                  <i className="fa-solid fa-circle-check fs-2 text-success"></i>
                  <div>
                    <h5 className="fw-bold mb-1">¡Mensaje Enviado con Éxito!</h5>
                    <p className="mb-0 small">
                      Gracias por escribirnos. Un asesor de MARCH'S COSAS LINDAS te responderá en minutos.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-dark">Nombre Completo *</label>
                    <input
                      type="text"
                      name="nombre"
                      required
                      className="form-control form-control-lg rounded-3 border-light bg-gris-claro fs-6"
                      placeholder="Ej: María Fernanda"
                      value={formData.nombre}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold small text-dark">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="correo"
                      required
                      className="form-control form-control-lg rounded-3 border-light bg-gris-claro fs-6"
                      placeholder="ejemplo@correo.com"
                      value={formData.correo}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label fw-semibold small text-dark">Teléfono / WhatsApp *</label>
                    <input
                      type="tel"
                      name="telefono"
                      required
                      className="form-control form-control-lg rounded-3 border-light bg-gris-claro fs-6"
                      placeholder="+593 99 123 4567"
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label fw-semibold small text-dark">Mensaje o Consulta *</label>
                    <textarea
                      name="mensaje"
                      required
                      rows={4}
                      className="form-control rounded-3 border-light bg-gris-claro fs-6"
                      placeholder="Cuéntanos la ocasión especial y qué detalle te gustaría cotizar o personalizar..."
                      value={formData.mensaje}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="col-md-12 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary-custom w-100 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 shadow"
                    >
                      {loading ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        <>
                          <i className="fa-solid fa-paper-plane"></i>
                          <span>Enviar mensaje</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Google Maps Container */}
            <div className="bg-white p-3 rounded-4 shadow-sm border border-rosa-pastel overflow-hidden">
              <h6 className="fw-bold text-dark font-heading mb-3 px-2">
                <i className="fa-solid fa-map-location-dot text-rosa-intenso me-2"></i> Nuestra Ubicación en el Mapa
              </h6>
              <div className="rounded-3 overflow-hidden" style={{ height: '280px' }}>
                <iframe
                  title="Ubicación MARCH'S COSAS LINDAS"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7901!2d-78.4878!3d-0.2078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMCDCsDEyJzI4LjEiUyA3OMKwMjknMTYuMSJX!5e0!3m2!1ses!2sec!4v1650000000000!5m2!1ses!2sec"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
