import React from 'react';

import plushBearImg from '../assets/images/plush_bear_gift_1784841704476.jpg';
import flowerBouquetImg from '../assets/images/flower_bouquet_gift_1784841713849.jpg';
import surpriseBoxImg from '../assets/images/surprise_gift_box_1784841724916.jpg';

interface ProductosDestacadosProps {
  onSelectCategory: (category: string) => void;
}

export const ProductosDestacados: React.FC<ProductosDestacadosProps> = ({ onSelectCategory }) => {
  const categories = [
    {
      id: 'peluchitos',
      emoji: '🧸',
      title: 'Peluchitos',
      subtitle: 'Ternura e Incondicionalidad',
      description: 'Osos gigantes, personajes Stitch, conejitos afelpados y peluches antialérgicos ultra suaves para abrazos inolvidables.',
      image: plushBearImg,
      badge: 'Súper Tiernos',
      accentColor: 'var(--rosa-intenso)',
    },
    {
      id: 'flores',
      emoji: '🌸',
      title: 'Flores',
      subtitle: 'Elegancia & Fragancia Natural',
      description: 'Ramos de rosas rojas de exportación, tulipanes holandeses, girasoles radiantes y rosas preservadas eternas.',
      image: flowerBouquetImg,
      badge: 'Frecuencia & Elegancia',
      accentColor: 'var(--dorado)',
    },
    {
      id: 'detalles',
      emoji: '🎁',
      title: 'Detalles',
      subtitle: 'Sorpresas & Personalización',
      description: 'Cajas sorpresa explicativas, chocolates artesanales, globos con helio, tazas con foto, desayunos y más.',
      image: surpriseBoxImg,
      badge: 'Creatividad Pura',
      accentColor: 'var(--rosa-intenso)',
    },
  ];

  return (
    <section className="py-5 bg-gris-claro">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-category mb-2 px-3 py-2 text-uppercase">Nuestras Colecciones</span>
          <h2 className="display-5 font-heading fw-bold text-dark section-title">
            Productos <span className="text-rosa-intenso">Destacados</span>
          </h2>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            Descubre nuestras categorías principales diseñadas para enamorar y emocionar en cualquier ocasión.
          </p>
        </div>

        {/* 3 Highlight Cards */}
        <div className="row g-4">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="col-lg-4 col-md-6"
              data-aos="fade-up"
              data-aos-delay={idx * 150}
            >
              <div className="card h-100 card-hover shadow-sm border-0 position-relative d-flex flex-column">
                {/* Image zoom container */}
                <div className="card-img-zoom-container" style={{ height: '260px' }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-100 h-100 object-fit-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="position-absolute top-0 end-0 m-3">
                    <span className="badge rounded-pill bg-white text-dark shadow-sm px-3 py-2 fw-semibold">
                      {cat.emoji} {cat.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="card-body p-4 d-flex flex-column justify-content-between bg-white">
                  <div>
                    <span className="text-uppercase small fw-bold text-dorado tracking-wider d-block mb-1">
                      {cat.subtitle}
                    </span>
                    <h3 className="card-title fw-bold text-dark mb-3 font-heading d-flex align-items-center gap-2">
                      <span>{cat.emoji}</span> {cat.title}
                    </h3>
                    <p className="card-text text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {cat.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="btn btn-outline-custom border-rosa-pastel text-rosa-intenso w-100 py-2.5 fw-semibold d-flex align-items-center justify-content-center gap-2 rounded-pill hover-bg-rosa-intenso"
                    style={{
                      borderColor: 'var(--rosa-pastel)',
                      color: 'var(--rosa-intenso)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <span>Ver más en {cat.title}</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
