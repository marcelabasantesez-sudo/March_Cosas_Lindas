import React, { useState } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [globalCardMsg, setGlobalCardMsg] = useState('');

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      let itemPrice = item.product.price * item.quantity;
      if (item.addChocolates) itemPrice += 5.50;
      if (item.addBalloon) itemPrice += 4.00;
      return acc + itemPrice;
    }, 0);
  };

  const handleCheckoutWhatsApp = () => {
    if (cartItems.length === 0) return;

    let text = `¡Hola MARCH'S COSAS LINDAS! Quisiera realizar el siguiente pedido:\n\n`;
    text += `📋 *RESUMEN DEL PEDIDO:*\n`;

    cartItems.forEach((item, idx) => {
      let itemPrice = item.product.price * item.quantity;
      if (item.addChocolates) itemPrice += 5.50;
      if (item.addBalloon) itemPrice += 4.00;

      text += `${idx + 1}. *${item.product.name}* (x${item.quantity}) - $${itemPrice.toFixed(2)}\n`;
      if (item.recipientName) text += `   👤 Para: ${item.recipientName}\n`;
      if (item.personalizedCardText) text += `   💌 Tarjeta: "${item.personalizedCardText}"\n`;
      if (item.addChocolates) text += `   🍫 Extra: Chocolates Finos (+$5.50)\n`;
      if (item.addBalloon) text += `   🎈 Extra: Globo Personalizado (+$4.00)\n`;
      text += `\n`;
    });

    text += `💰 *TOTAL A PAGAR: $${calculateSubtotal().toFixed(2)}*\n\n`;

    if (deliveryDate) text += `📅 *Fecha de entrega requerida:* ${deliveryDate}\n`;
    if (deliveryAddress) text += `📍 *Dirección de entrega:* ${deliveryAddress}\n`;
    if (globalCardMsg) text += `💌 *Notas adicionales:* ${globalCardMsg}\n`;

    text += `\n¿Me indican los métodos de pago disponible (Transferencia / Tarjeta) y confirmación? Muchas gracias.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/593996360611?text=${encoded}`, '_blank');
  };

  return (
    <div
      className="position-fixed inset-0 w-100 h-100 d-flex justify-content-end"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1060 }}
      onClick={onClose}
    >
      <div
        className="bg-white h-100 shadow-lg d-flex flex-column overflow-hidden position-relative"
        style={{ width: '100%', maxWidth: '480px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-rosa-pastel-light border-bottom border-rosa-pastel d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-cart-shopping text-rosa-intenso fs-4"></i>
            <div>
              <h5 className="fw-bold mb-0 text-dark font-heading">Mi Pedido</h5>
              <span className="small text-muted">{cartItems.length} items agregados</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-close shadow-none"
            aria-label="Cerrar"
          ></button>
        </div>

        {/* Body - Item list */}
        <div className="flex-fill p-4 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <i className="fa-solid fa-heart-crack fs-1 text-rosa-pastel mb-3 d-block"></i>
              <h5 className="fw-bold text-dark font-heading">Tu carrito está vacío</h5>
              <p className="text-muted small">Agrega un detalle especial para empezar tu pedido.</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3 rounded-4 bg-gris-claro border border-light position-relative d-flex gap-3 align-items-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="rounded-3 object-fit-cover shadow-sm"
                    style={{ width: '70px', height: '70px' }}
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-fill">
                    <div className="d-flex align-items-start justify-content-between">
                      <h6 className="fw-bold text-dark mb-1 font-heading extra-small" style={{ fontSize: '0.9rem' }}>
                        {item.product.name}
                      </h6>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="btn btn-sm btn-link text-danger p-0 ms-2"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>

                    <div className="text-rosa-intenso fw-bold extra-small mb-1">
                      ${item.product.price.toFixed(2)} cada uno
                    </div>

                    {item.recipientName && (
                      <div className="extra-small text-muted">
                        👤 Para: <strong>{item.recipientName}</strong>
                      </div>
                    )}

                    {item.personalizedCardText && (
                      <div className="extra-small text-muted italic">
                        💌 "{item.personalizedCardText}"
                      </div>
                    )}

                    {/* Quantity counter */}
                    <div className="d-flex align-items-center justify-content-between mt-2 pt-2 border-top">
                      <div className="d-flex align-items-center border rounded-pill bg-white px-2">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="btn btn-sm btn-link text-dark p-0 px-1"
                        >
                          <i className="fa-solid fa-minus extra-small"></i>
                        </button>
                        <span className="fw-bold extra-small px-2">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="btn btn-sm btn-link text-dark p-0 px-1"
                        >
                          <i className="fa-solid fa-plus extra-small"></i>
                        </button>
                      </div>

                      <span className="fw-bold text-dark small">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery Details inputs */}
              <div className="mt-3 p-3 rounded-4 bg-white border border-rosa-pastel">
                <h6 className="fw-bold text-dark small mb-3">
                  <i className="fa-solid fa-truck-ramp-box text-dorado me-1"></i> Datos para la Entrega
                </h6>

                <div className="mb-2">
                  <label className="form-label extra-small fw-semibold text-dark mb-1">Fecha deseada de entrega</label>
                  <input
                    type="date"
                    className="form-control form-control-sm rounded-3 border-light bg-gris-claro"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label extra-small fw-semibold text-dark mb-1">Dirección o Sector</label>
                  <input
                    type="text"
                    className="form-control form-control-sm rounded-3 border-light bg-gris-claro"
                    placeholder="Ej: Av. Amazonas y República, Sector La Carolina"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label extra-small fw-semibold text-dark mb-1">Indicaciones especiales</label>
                  <input
                    type="text"
                    className="form-control form-control-sm rounded-3 border-light bg-gris-claro"
                    placeholder="Ej: Entregar en garita a nombre de Camila"
                    value={globalCardMsg}
                    onChange={(e) => setGlobalCardMsg(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-white border-top border-light shadow-lg">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="text-muted fw-semibold">Total a Pagar:</span>
              <span className="fs-3 fw-bold text-rosa-intenso font-heading">
                ${calculateSubtotal().toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleCheckoutWhatsApp}
              className="btn btn-golden-custom text-white w-100 py-3 rounded-pill fw-bold shadow-lg d-flex align-items-center justify-content-center gap-2"
            >
              <i className="fa-brands fa-whatsapp fs-4"></i>
              <span>Enviar Pedido por WhatsApp</span>
            </button>

            <button
              onClick={onClearCart}
              className="btn btn-sm btn-link text-muted w-100 mt-2 extra-small text-decoration-none"
            >
              Vaciar Carrito
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
