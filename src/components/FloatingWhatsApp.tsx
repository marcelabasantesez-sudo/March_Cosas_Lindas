import React from 'react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/593996360611?text=¡Hola!%20Me%20gustaría%20saber%20más%20sobre%20sus%20regalos%20y%20detalles%20de%20March's%20Cosas%20Lindas."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float text-decoration-none"
      title="Escríbenos por WhatsApp"
      aria-label="WhatsApp Chat"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
};
