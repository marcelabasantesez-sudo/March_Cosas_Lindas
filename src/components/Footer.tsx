import React, { useState } from 'react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <footer className="bg-dark text-white pt-5 pb-4 position-relative border-top border-warning">
      <div className="container py-4">
        <div className="row g-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex flex-column mb-3">
              <span
                className="font-logo text-rosa-pastel"
                style={{ fontSize: '2.8rem', lineHeight: '1', textShadow: '0 2px 8px rgba(236,64,122,0.3)' }}
              >
                March's
              </span>
              <span
                className="fw-bold tracking-wider text-dorado text-uppercase"
                style={{ fontSize: '0.8rem', letterSpacing: '3px' }}
              >
                Cosas Lindas
              </span>
            </div>

            <p className="text-white-50 small mb-4" style={{ lineHeight: '1.7' }}>
              Tienda de regalos, peluches, flores y detalles únicos diseñados para emocionar en cada fecha especial. Transmitimos amor, ternura y alegría en cada entrega.
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px' }}
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px' }}
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px' }}
                aria-label="TikTok"
              >
                <i className="fa-brands fa-tiktok"></i>
              </a>

              <a
                href="https://wa.me/593996360611"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success text-white rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px' }}
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp fs-5"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold text-dorado text-uppercase font-heading mb-3">Enlaces Rápidos</h6>
            <ul className="list-unstyled text-white-50 small d-flex flex-column gap-2">
              <li>
                <button
                  onClick={() => onNavigate('inicio')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('galeria')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Galería de Fotos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('peluchitos')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Peluchitos 🧸
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('flores')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Flores 🌸
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('detalles')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Detalles 🎁
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contacto')}
                  className="btn btn-link text-white-50 text-decoration-none p-0 hover-text-white"
                >
                  <i className="fa-solid fa-chevron-right extra-small text-rosa-intenso me-2"></i>Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Horarios de Atención */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-dorado text-uppercase font-heading mb-3">Horarios de Atención</h6>
            <ul className="list-unstyled text-white-50 small d-flex flex-column gap-2">
              <li className="d-flex justify-content-between border-bottom border-secondary pb-1">
                <span>Lunes a Viernes:</span>
                <span className="text-white font-mono">8:00 AM - 8:00 PM</span>
              </li>
              <li className="d-flex justify-content-between border-bottom border-secondary pb-1">
                <span>Sábados:</span>
                <span className="text-white font-mono">8:00 AM - 8:00 PM</span>
              </li>
              <li className="d-flex justify-content-between border-bottom border-secondary pb-1">
                <span>Domingos y Feriados:</span>
                <span className="text-white font-mono">9:00 AM - 6:00 PM</span>
              </li>
            </ul>
            <p className="extra-small text-white-50 mt-3">
              <i className="fa-solid fa-bell text-rosa-pastel me-1"></i> Pedidos programados las 24 horas vía WhatsApp.
            </p>
          </div>

          {/* Contact Summary */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-dorado text-uppercase font-heading mb-3">Atención al Cliente</h6>
            <p className="small text-white-50 mb-2">
              <i className="fa-solid fa-location-dot text-rosa-intenso me-2"></i>
              Avda. Juan Félix Proaño y Valeta
            </p>
            <p className="small text-white-50 mb-2">
              <i className="fa-solid fa-phone text-rosa-intenso me-2"></i>
              <a href="tel:+593996360611" className="text-white-50 text-decoration-none hover-text-white">0996360611</a>
            </p>
            <p className="small text-white-50 mb-3">
              <i className="fa-solid fa-envelope text-rosa-intenso me-2"></i>
              contacto@marchscosaslindas.com
            </p>

            <a
              href="https://wa.me/593996360611?text=¡Hola!%20Deseo%20hacer%20un%20pedido"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-golden-custom text-white rounded-pill px-3 py-2 w-100 fw-bold"
            >
              <i className="fa-brands fa-whatsapp fs-6 me-2"></i> Chat Directo WhatsApp
            </a>
          </div>
        </div>

        {/* Sub-footer Copyright */}
        <div className="pt-4 mt-4 border-top border-secondary text-center text-md-between d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 extra-small text-white-50">
          <div>
            © 2026 <strong>MARCH'S COSAS LINDAS</strong>. Todos los derechos reservados.
          </div>

          <div className="d-flex gap-3">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="btn btn-link text-white-50 text-decoration-none p-0 extra-small hover-text-white"
            >
              Política de Privacidad
            </button>
            <span>|</span>
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="btn btn-link text-white-50 text-decoration-none p-0 extra-small hover-text-white"
            >
              Términos de Servicio
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div
          className="modal fade show d-block text-dark"
          tabIndex={-1}
          style={{ backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1070 }}
          onClick={() => setShowPrivacyModal(false)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rounded-4 border-0 p-4">
              <div className="modal-header border-0 pb-0">
                <h5 className="fw-bold font-heading text-dark">Política de Privacidad & Seguridad</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowPrivacyModal(false)}
                ></button>
              </div>
              <div className="modal-body small text-muted">
                <p>
                  En <strong>MARCH'S COSAS LINDAS</strong> garantizamos la confidencialidad absoluta de tus datos personales, direcciones de entrega y mensajes de tarjetas.
                </p>
                <p>
                  Tus datos se utilizan únicamente para procesar tu pedido de regalo y coordinar la entrega a domicilio con total discreción y puntualidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
