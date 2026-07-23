import React, { useState } from 'react';
import { galleryData } from '../data/gallery';
import { GalleryItem } from '../types';

interface GaleriaViewProps {
  onSelectItemForOrder: (title: string) => void;
}

export const GaleriaView: React.FC<GaleriaViewProps> = ({ onSelectItemForOrder }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'todos', label: 'Todas las Fotos', icon: 'fa-images' },
    { id: 'peluchitos', label: 'Peluchitos 🧸', icon: 'fa-teddy-bear' },
    { id: 'flores', label: 'Flores 🌸', icon: 'fa-seedling' },
    { id: 'detalles', label: 'Detalles 🎁', icon: 'fa-gift' },
  ];

  const filteredItems = selectedCategory === 'todos'
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory);

  return (
    <section className="py-5 bg-gris-claro min-vh-100" style={{ paddingTop: '100px' }}>
      <div className="container py-4">
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-category mb-2 px-3 py-2 text-uppercase">
            <i className="fa-solid fa-camera-retro me-1"></i> Nuestra Galería
          </span>
          <h1 className="display-4 font-heading fw-bold text-dark section-title">
            Galería de <span className="text-rosa-intenso font-logo">Cosas Lindas</span>
          </h1>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            Explora la belleza y creatividad de nuestros arreglos, entregas y detalles entregados a nuestros clientes.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5" data-aos="fade-up">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`btn px-4 py-2 rounded-pill fw-semibold transition shadow-sm ${
                selectedCategory === cat.id
                  ? 'btn-primary-custom'
                  : 'btn-light text-dark border-light hover-bg-rosa-pastel'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Pinterest Style Grid */}
        <div className="masonry-grid">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="gallery-card card-hover"
              onClick={() => setLightboxItem(item)}
              data-aos="fade-up"
              data-aos-delay={(idx % 6) * 100}
            >
              <div className="position-relative overflow-hidden" style={{ height: '320px' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-100 h-100 object-fit-cover rounded-4"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay */}
                <div className="gallery-overlay">
                  <span className="badge badge-golden align-self-start mb-2">
                    {item.occasion}
                  </span>
                  <h5 className="fw-bold text-white mb-1 font-heading">{item.title}</h5>
                  <p className="small text-white-50 mb-3">{item.description}</p>
                  <div className="d-flex align-items-center gap-2 text-white small fw-bold">
                    <i className="fa-solid fa-magnifying-glass-plus"></i> Ver en tamaño completo
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-5">
            <i className="fa-regular fa-image fs-1 text-muted mb-3 d-block"></i>
            <p className="text-muted">No se encontraron fotografías en esta categoría.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="modal fade show d-block"
          tabIndex={-1}
          style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1060 }}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden bg-white">
              <div className="modal-header border-0 bg-rosa-pastel-light px-4 py-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="badge badge-category">{lightboxItem.categoryLabel}</span>
                  <span className="badge badge-golden">{lightboxItem.occasion}</span>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Cerrar"
                ></button>
              </div>

              <div className="modal-body p-0">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-100 object-fit-cover"
                  style={{ maxHeight: '500px' }}
                  referrerPolicy="no-referrer"
                />
                <div className="p-4">
                  <h4 className="fw-bold text-dark font-heading mb-2">{lightboxItem.title}</h4>
                  <p className="text-muted mb-4">{lightboxItem.description}</p>

                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3 border-top">
                    <span className="small text-muted">
                      <i className="fa-solid fa-sparkles text-dorado me-1"></i>
                      Fotos reales de entregas en MARCH'S COSAS LINDAS
                    </span>

                    <button
                      onClick={() => {
                        onSelectItemForOrder(lightboxItem.title);
                        setLightboxItem(null);
                      }}
                      className="btn btn-golden-custom text-white fw-bold d-flex align-items-center gap-2 py-2 px-4"
                    >
                      <i className="fa-brands fa-whatsapp fs-5"></i>
                      <span>Consultar o Pedir Este Detalle</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
