import React, { useState, useEffect } from 'react';
import { CartItem } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartItems,
  setIsCartOpen,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (tabName: string) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        scrolled ? 'navbar-glass py-2' : 'bg-white py-3 border-bottom border-light'
      }`}
      style={{ transition: 'all 0.3s ease', zIndex: 1040 }}
    >
      <div className="container">
        {/* Brand Logo */}
        <a
          className="navbar-brand d-flex align-items-center cursor-pointer"
          onClick={() => handleNavClick('inicio')}
          style={{ cursor: 'pointer' }}
        >
          <div className="d-flex flex-column">
            <span
              className="font-logo text-rosa-intenso"
              style={{ fontSize: '2.2rem', lineHeight: '1.1', textShadow: '0 2px 4px rgba(236,64,122,0.1)' }}
            >
              March's
            </span>
            <span
              className="fw-bold tracking-wider text-dorado text-uppercase"
              style={{ fontSize: '0.65rem', letterSpacing: '3px', marginTop: '-4px' }}
            >
              Cosas Lindas
            </span>
          </div>
        </a>

        {/* Action icons & Hamburger for Mobile */}
        <div className="d-flex align-items-center d-lg-none gap-2">
          {/* Cart button mobile */}
          <button
            className="btn btn-sm rounded-circle text-white position-relative bg-rosa-intenso p-2"
            onClick={() => setIsCartOpen(true)}
            aria-label="Carrito de compras"
          >
            <i className="fa-solid fa-cart-shopping"></i>
            {totalCartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark border border-white">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Hamburger toggle */}
          <button
            className="navbar-toggler border-0 shadow-none p-2"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-controls="navbarNav"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark text-rosa-intenso' : 'fa-bars text-rosa-intenso'} fs-3`}></i>
          </button>
        </div>

        {/* Collapsible Nav items */}
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show mt-3 p-3 bg-white rounded-3 shadow-lg' : ''}`} id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium gap-lg-2 text-center text-lg-start">
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'inicio' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark hover-rosa'
                }`}
                onClick={() => handleNavClick('inicio')}
              >
                Inicio
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'galeria' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark'
                }`}
                onClick={() => handleNavClick('galeria')}
              >
                Galería
              </button>
            </li>

            {/* Menu Dropdown / Direct Catalogs */}
            <li className="nav-item dropdown">
              <button
                className={`nav-link btn btn-link dropdown-toggle text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'menu' || activeTab === 'peluchitos' || activeTab === 'flores' || activeTab === 'detalles'
                    ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold'
                    : 'text-dark'
                }`}
                type="button"
                id="menuDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Menú Catálogo
              </button>
              <ul className="dropdown-menu border-0 shadow-lg rounded-3 py-2" aria-labelledby="menuDropdown">
                <li>
                  <button
                    className="dropdown-item py-2 px-3 d-flex align-items-center gap-2"
                    onClick={() => handleNavClick('menu')}
                  >
                    <i className="fa-solid fa-border-all text-rosa-intenso"></i> Todo el Catálogo
                  </button>
                </li>
                <li><hr className="dropdown-divider my-1" /></li>
                <li>
                  <button
                    className="dropdown-item py-2 px-3 d-flex align-items-center gap-2"
                    onClick={() => handleNavClick('peluchitos')}
                  >
                    🧸 Peluchitos
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item py-2 px-3 d-flex align-items-center gap-2"
                    onClick={() => handleNavClick('flores')}
                  >
                    🌸 Flores
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item py-2 px-3 d-flex align-items-center gap-2"
                    onClick={() => handleNavClick('detalles')}
                  >
                    🎁 Detalles
                  </button>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'peluchitos' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark'
                }`}
                onClick={() => handleNavClick('peluchitos')}
              >
                Peluchitos
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'flores' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark'
                }`}
                onClick={() => handleNavClick('flores')}
              >
                Flores
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'detalles' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark'
                }`}
                onClick={() => handleNavClick('detalles')}
              >
                Detalles
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-pill transition ${
                  activeTab === 'contacto' ? 'bg-rosa-pastel-light text-rosa-intenso fw-bold' : 'text-dark'
                }`}
                onClick={() => handleNavClick('contacto')}
              >
                Contacto
              </button>
            </li>
          </ul>

          {/* Cart & Order Button Desktop */}
          <div className="d-none d-lg-flex align-items-center gap-3">
            <button
              className="btn position-relative rounded-pill px-3 py-2 border border-rosa-pastel bg-rosa-pastel-light text-rosa-intenso font-semibold hover-bg-rosa transition d-flex align-items-center gap-2"
              onClick={() => setIsCartOpen(true)}
              style={{ fontWeight: 600 }}
            >
              <i className="fa-solid fa-heart text-rosa-intenso fs-5"></i>
              <span>Mi Pedido</span>
              {totalCartCount > 0 ? (
                <span className="badge rounded-pill bg-rosa-intenso text-white ms-1">
                  {totalCartCount}
                </span>
              ) : (
                <span className="badge rounded-pill bg-secondary text-white ms-1">0</span>
              )}
            </button>

            <a
              href="https://wa.me/593996360611?text=¡Hola!%20Deseo%20información%20sobre%20sus%20regalos%20en%20March's%20Cosas%20Lindas"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-golden-custom text-white d-flex align-items-center gap-2 py-2 px-3 text-nowrap"
              style={{ fontSize: '0.9rem' }}
            >
              <i className="fa-brands fa-whatsapp fs-5"></i>
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
