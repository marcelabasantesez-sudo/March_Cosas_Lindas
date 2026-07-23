import React, { useState } from 'react';
import { productsData } from '../data/products';
import { Product, OccasionType } from '../types';

interface MenuCatalogViewProps {
  initialCategory?: string;
  onOpenProductModal: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const MenuCatalogView: React.FC<MenuCatalogViewProps> = ({
  initialCategory = 'todos',
  onOpenProductModal,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'popular'>('popular');

  const occasionsList: OccasionType[] = [
    'Todas',
    'Cumpleaños',
    'Aniversarios',
    'San Valentín',
    'Día de la Madre',
    'Graduaciones',
    'Navidad',
  ];

  // Filtering Logic
  let filteredProducts = productsData.filter((prod) => {
    // Category match
    const matchCategory =
      selectedCategory === 'todos' || prod.category === selectedCategory;

    // Occasion match
    const matchOccasion =
      selectedOccasion === 'Todas' || prod.occasion === selectedOccasion;

    // Search query match
    const query = searchQuery.toLowerCase().trim();
    const matchSearch =
      query === '' ||
      prod.name.toLowerCase().includes(query) ||
      prod.description.toLowerCase().includes(query) ||
      prod.categoryLabel.toLowerCase().includes(query);

    return matchCategory && matchOccasion && matchSearch;
  });

  // Sorting logic
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    filteredProducts.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
  }

  return (
    <section className="py-5 bg-gris-claro min-vh-100" style={{ paddingTop: '100px' }}>
      <div className="container py-4">
        {/* Header Title */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge badge-category mb-2 px-3 py-2 text-uppercase">
            <i className="fa-solid fa-gift me-1"></i> Catálogo Completo
          </span>
          <h1 className="display-4 font-heading fw-bold text-dark section-title">
            Nuestros <span className="text-rosa-intenso font-logo">Regalos y Detalles</span>
          </h1>
          <p className="lead text-muted mt-3 max-w-xl mx-auto">
            Selecciona el regalo perfecto para sorprender y llenar de emoción a quien más quieres.
          </p>
        </div>

        {/* Search and Category Control Panel */}
        <div className="bg-white p-4 rounded-4 shadow-sm mb-5 border border-rosa-pastel" data-aos="fade-up">
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-lg-5">
              <div className="position-relative">
                <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                <input
                  type="text"
                  className="form-control form-control-lg ps-5 rounded-pill border-light bg-gris-claro fs-6"
                  placeholder="Buscar regalo, peluche, flores o chocolates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="btn btn-sm btn-link position-absolute top-50 end-0 translate-middle-y me-2 text-muted"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="col-lg-4">
              <div className="d-flex rounded-pill bg-gris-claro p-1 border">
                <button
                  onClick={() => setSelectedCategory('todos')}
                  className={`btn btn-sm rounded-pill flex-fill fw-semibold transition ${
                    selectedCategory === 'todos' ? 'bg-rosa-intenso text-white shadow-sm' : 'text-dark'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setSelectedCategory('peluchitos')}
                  className={`btn btn-sm rounded-pill flex-fill fw-semibold transition ${
                    selectedCategory === 'peluchitos' ? 'bg-rosa-intenso text-white shadow-sm' : 'text-dark'
                  }`}
                >
                  🧸 Peluchitos
                </button>
                <button
                  onClick={() => setSelectedCategory('flores')}
                  className={`btn btn-sm rounded-pill flex-fill fw-semibold transition ${
                    selectedCategory === 'flores' ? 'bg-rosa-intenso text-white shadow-sm' : 'text-dark'
                  }`}
                >
                  🌸 Flores
                </button>
                <button
                  onClick={() => setSelectedCategory('detalles')}
                  className={`btn btn-sm rounded-pill flex-fill fw-semibold transition ${
                    selectedCategory === 'detalles' ? 'bg-rosa-intenso text-white shadow-sm' : 'text-dark'
                  }`}
                >
                  🎁 Detalles
                </button>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="col-lg-3">
              <select
                className="form-select form-select-lg rounded-pill border-light bg-gris-claro fs-6"
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
              >
                <option value="popular">Ordenar: Más Populares</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
              </select>
            </div>
          </div>

          {/* Occasion Filter Tags */}
          <div className="mt-4 pt-3 border-top d-flex flex-wrap align-items-center gap-2">
            <span className="small text-muted fw-bold me-2">Filtrar por Ocasión:</span>
            {occasionsList.map((occ) => (
              <button
                key={occ}
                onClick={() => setSelectedOccasion(occ)}
                className={`btn btn-sm rounded-pill px-3 py-1 transition ${
                  selectedOccasion === occ
                    ? 'bg-dorado text-white fw-bold shadow-sm'
                    : 'bg-light text-dark hover-bg-rosa-pastel'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="row g-4">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              className="col-12 col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay={(idx % 6) * 80}
            >
              <div className="card h-100 card-hover border-0 shadow-sm rounded-4 overflow-hidden d-flex flex-column bg-white">
                {/* Image Container */}
                <div className="card-img-zoom-container position-relative" style={{ height: '270px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 h-100 object-fit-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges Overlay */}
                  <div className="position-absolute top-0 start-0 m-3 d-flex flex-column gap-1">
                    {product.badge && (
                      <span className="badge bg-rosa-intenso text-white shadow-sm px-3 py-2 rounded-pill fw-semibold">
                        {product.badge}
                      </span>
                    )}
                    <span className="badge badge-golden shadow-sm px-3 py-1.5 rounded-pill">
                      {product.occasion}
                    </span>
                  </div>

                  {/* Rating Badge */}
                  <div className="position-absolute bottom-0 end-0 m-3 bg-white px-2.5 py-1 rounded-pill shadow-sm d-flex align-items-center gap-1 small fw-bold">
                    <i className="fa-solid fa-star text-warning"></i>
                    <span>{product.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="card-body p-4 d-flex flex-column justify-content-between">
                  <div>
                    <span className="badge badge-category mb-2">{product.categoryLabel}</span>
                    <h4 className="fw-bold text-dark mb-2 font-heading" style={{ fontSize: '1.15rem' }}>
                      {product.name}
                    </h4>
                    <p className="text-muted small mb-3" style={{ lineHeight: '1.5', minHeight: '40px' }}>
                      {product.description}
                    </p>
                  </div>

                  <div>
                    {/* Price & Action Row */}
                    <div className="d-flex align-items-center justify-content-between pt-3 border-top mb-3">
                      <div>
                        <span className="text-muted extra-small d-block">Precio</span>
                        <span className="fs-4 fw-bold text-rosa-intenso font-heading">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="btn btn-outline-custom border-rosa-pastel text-rosa-intenso rounded-pill px-3 py-2 text-nowrap fw-semibold hover-bg-rosa"
                      >
                        <i className="fa-solid fa-eye me-1"></i> Ver detalle
                      </button>
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className="btn btn-primary-custom w-100 py-2.5 d-flex align-items-center justify-content-center gap-2 rounded-pill fw-bold"
                    >
                      <i className="fa-solid fa-cart-plus fs-5"></i>
                      <span>Agregar al Pedido</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Search Result */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm my-4">
            <i className="fa-solid fa-gift fs-1 text-rosa-pastel mb-3"></i>
            <h4 className="fw-bold text-dark font-heading">No encontramos regalos con ese criterio</h4>
            <p className="text-muted">Intenta borrar el término de búsqueda o seleccionar otra categoría.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todos');
                setSelectedOccasion('Todas');
              }}
              className="btn btn-primary-custom rounded-pill mt-2"
            >
              Restablecer Filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
