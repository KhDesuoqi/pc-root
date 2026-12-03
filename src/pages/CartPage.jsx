import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Tag, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductVisual from '../components/ProductVisual';

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const discount = promoApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const shipping = cartSubtotal === 0 || cartSubtotal >= 250 ? 0 : 15;
  const total = Math.max(0, cartSubtotal - discount + shipping);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'PCROOT10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try PCROOT10 for 10% off.');
    }
  };

  const handleCheckout = () => {
    const order = placeOrder({ subtotal: cartSubtotal, discount, shipping, total });
    if (order) {
      setCompletedOrder(order);
      setPromoApplied(false);
      setPromoInput('');
    }
  };

  if (completedOrder) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state card">
            <span className="success-icon">
              <CheckCircle2 size={44} />
            </span>
            <h2>Order Confirmed!</h2>
            <p>
              Thank you for shopping with <strong>PC Root</strong>. Your order{' '}
              <strong>{completedOrder.id}</strong> (${completedOrder.total.toLocaleString()}) has
              been saved to your account history.
            </p>
            <div className="hero__actions" style={{ justifyContent: 'center' }}>
              <Link to="/account" className="btn btn--primary">
                View Order in Account
              </Link>
              <Link to="/products" className="btn btn--secondary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__kicker">Checkout</span>
          <h1 className="page-banner__title">Shopping Cart</h1>
          <p className="page-banner__desc">
            Review your hardware selection, apply promo codes, and complete your order.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cart.length === 0 ? (
            <div className="empty-state card">
              <ShoppingBag size={42} color="#64748B" />
              <h3>Your cart is currently empty</h3>
              <p>Explore laptops, monitors, components, and accessories to start your build.</p>
              <Link to="/products" className="btn btn--primary">
                Browse Products <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-row card">
                    <Link to={`/product/${item.id}`} className="cart-row__thumb">
                      <ProductVisual category={item.category} />
                    </Link>

                    <div className="cart-row__info">
                      <span className="product-card__brand">{item.brand}</span>
                      <Link to={`/product/${item.id}`} className="cart-row__title">
                        {item.name}
                      </Link>
                      <span className="cart-row__unit">${item.price.toLocaleString()} each</span>
                    </div>

                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-row__total">
                      ${(item.price * item.quantity).toLocaleString()}
                    </div>

                    <button
                      type="button"
                      className="icon-btn icon-btn--danger"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <aside className="summary-card card card--padded">
                <h2>Order Summary</h2>

                <form className="promo-form" onSubmit={handleApplyPromo}>
                  <div className="promo-input-wrap">
                    <Tag size={15} />
                    <input
                      type="text"
                      placeholder="Promo code (PCROOT10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn--secondary btn--sm">
                    Apply
                  </button>
                </form>
                {promoError && <p className="form-error">{promoError}</p>}
                {promoApplied && (
                  <p className="form-success">Code PCROOT10 applied — 10% off!</p>
                )}

                <div className="summary-lines">
                  <div className="summary-line">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="summary-line summary-line--accent">
                      <span>Discount (10%)</span>
                      <span>−${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="summary-line">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                  </div>
                  <div className="summary-line summary-line--total">
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn--primary btn--lg btn--full"
                  onClick={handleCheckout}
                >
                  Place Order <ArrowRight size={18} />
                </button>
                <p className="summary-note">
                  Orders placed here are automatically synced to your Account page.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
