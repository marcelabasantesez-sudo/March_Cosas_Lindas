import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCartCustom: (
    product: Product,
    quantity: number,
    cardText: string,
    recipientName: string,
    addChocolates: boolean,
    addBalloon: boolean
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCartCustom,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [recipientName, setRecipientName] = useState('');
  const [cardText, setCardText] = useState('');
  const [addChocolates, setAddChocolates] = useState(false);
  const [addBalloon, setAddBalloon] = useState(false);

  const extraChocolatesPrice = 5.50;
  const extraBalloonPrice = 4.00;

  const calculateTotal = () => {
    let base = product.price * quantity;
    if (addChocolates) base += extraChocolatesPrice;
    if (addBalloon) base += extraBalloonPrice;
    return base;
  };

  const handleOrderWhatsAppDirect = () => {
    let msg = `¡Hola MARCH'S COSAS LINDAS! Deseo pedir el siguiente regalo:\n\n`;
    msg += `🎁 *${product.name}* (x${quantity})\n`;
    msg += `💰 Precio base: $${(product.price * quantity).toFixed(2)}\n`;

    if (recipientName) msg += `👤 Para: ${recipientName}\n`;
    if (cardText) msg += `💌 Mensaje de tarjeta: "${cardText}"\n`;
    if (addChocolates) msg += `🍫 Adicional: Caja de Chocolates Finos (+$${extraChocolatesPrice})\n`;
    if (addBalloon) msg += `🎈 Adicional: Globo Metalizado Personalizado (+$${extraBalloonPrice})\n`;

    msg += `\n💵 *Total estimado: $${calculateTotal().toFixed(2)}*\n\n`;
    msg += `¿Me ayudan a coordinar la entrega y datos de pago? Gracias.`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/593996360611?text=${encoded}`, '_blank');
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex={-1}
      style={{ backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1055 }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden bg-white">
          {/* Header */}
          <div className="modal-header border-0 bg-rosa-pastel-light px-4 py-3">
            <div className="d-flex align-items-center gap-2">
              <span className="badge badge-category">{product.categoryLabel}</span>
              <span className="badge badge-golden">{product.occasion}</span>
            </div>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Cerrar"
            ></button>
          </div>

          <div className="modal-body p-4">
            <div className="row g-4">
              {/* Product Image */}
              <div className="col-md-5">
                <div className="rounded-4 overflow-hidden border border-rosa-pastel shadow-sm" style={{ height: '320px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 h-100 object-fit-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-3 p-3 bg-gris-claro rounded-3 border">
                  <div className="d-flex align-items-center justify-content-between mb-1">
                    <span className="small text-muted fw-bold">Calificación de Clientes</span>
                    <div className="text-warning small">
                      <i className="fa-solid fa-star me-1"></i>
                      <span>{product.rating.toFixed(1)} / 5.0</span>
                    </div>
                  </div>
                  <span className="extra-small text-muted d-block">
                    {product.reviewsCount || 24} opiniones verficadas de entregas
                  </span>
                </div>
              </div>

              {/* Product Info & Personalization Form */}
              <div className="col-md-7">
                <h3 className="fw-bold text-dark font-heading mb-2">{product.name}</h3>

                <div className="fs-3 fw-bold text-rosa-intenso font-heading mb-3">
                  ${product.price.toFixed(2)}
                </div>

                <p className="text-muted small mb-3">{product.description}</p>

                {/* Details list */}
                {product.fullDetails && (
                  <div className="mb-4">
                    <h6 className="fw-bold text-dark small text-uppercase tracking-wider mb-2">
                      <i className="fa-solid fa-sparkles text-dorado me-1"></i> Qué Incluye Este Detalle:
                    </h6>
                    <ul className="list-unstyled text-muted extra-small mb-0 ms-1">
                      {product.fullDetails.map((det, idx) => (
                        <li key={idx} className="mb-1 d-flex align-items-center gap-2">
                          <i className="fa-solid fa-check text-success"></i>
                          <span>{det}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Personalization Section */}
                <div className="p-3 rounded-4 bg-rosa-pastel-light border border-rosa-pastel mb-3">
                  <h6 className="fw-bold text-rosa-intenso small mb-2 font-heading">
                    <i className="fa-solid fa-pen-fancy me-1"></i> Personaliza tu Regalo
                  </h6>

                  <div className="mb-2">
                    <label className="form-label extra-small fw-semibold text-dark mb-1">
                      ¿Para quién es el regalo? (Nombre de quien recibe)
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm rounded-3 border-light bg-white"
                      placeholder="Ej: Camila / Mamá / Mi Amor"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label extra-small fw-semibold text-dark mb-1">
                      Mensaje Especial para la Tarjeta de Regalo
                    </label>
                    <textarea
                      rows={2}
                      className="form-control form-control-sm rounded-3 border-light bg-white"
                      placeholder="Ej: ¡Feliz Cumpleaños mi vida! Gracias por llenar mis días de alegría."
                      value={cardText}
                      onChange={(e) => setCardText(e.target.value)}
                    ></textarea>
                  </div>

                  {/* Add-ons */}
                  <div className="mt-3 pt-2 border-top border-pink-20">
                    <span className="extra-small text-dark fw-bold d-block mb-2">
                      Adicionales Recomendados:
                    </span>
                    <div className="form-check form-switch small mb-1">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="addChoco"
                        checked={addChocolates}
                        onChange={(e) => setAddChocolates(e.target.checked)}
                      />
                      <label className="form-check-input-label text-dark" htmlFor="addChoco">
                        🍫 Agregar Caja de Chocolates Finos (+${extraChocolatesPrice.toFixed(2)})
                      </label>
                    </div>

                    <div className="form-check form-switch small">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="addBall"
                        checked={addBalloon}
                        onChange={(e) => setAddBalloon(e.target.checked)}
                      />
                      <label className="form-check-input-label text-dark" htmlFor="addBall">
                        🎈 Agregar Globo Metalizado Personalizado (+${extraBalloonPrice.toFixed(2)})
                      </label>
                    </div>
                  </div>
                </div>

                {/* Quantity and Action */}
                <div className="d-flex align-items-center gap-3 mb-4">
                  <span className="small fw-bold text-dark">Cantidad:</span>
                  <div className="d-flex align-items-center border rounded-pill bg-white px-2 py-1">
                    <button
                      className="btn btn-sm btn-link text-dark text-decoration-none px-2"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>
                    <span className="fw-bold px-2">{quantity}</span>
                    <button
                      className="btn btn-sm btn-link text-dark text-decoration-none px-2"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>

                  <div className="ms-auto text-end">
                    <span className="extra-small text-muted d-block">Subtotal:</span>
                    <span className="fw-bold fs-5 text-dark">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="d-grid gap-2">
                  <button
                    onClick={() => {
                      onAddToCartCustom(
                        product,
                        quantity,
                        cardText,
                        recipientName,
                        addChocolates,
                        addBalloon
                      );
                      onClose();
                    }}
                    className="btn btn-primary-custom py-2.5 rounded-pill fw-bold shadow"
                  >
                    <i className="fa-solid fa-cart-plus me-2"></i>
                    Agregar al Pedido (${calculateTotal().toFixed(2)})
                  </button>

                  <button
                    onClick={handleOrderWhatsAppDirect}
                    className="btn btn-golden-custom text-white py-2.5 rounded-pill fw-bold shadow"
                  >
                    <i className="fa-brands fa-whatsapp fs-5 me-2"></i>
                    Pedir Directo por WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
