import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import { currency } from "./data.js";

export default function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, subtotal } = useCart();
  const navigate = useNavigate();

  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <span>Cart</span>
      </div>

      <h1 className="page-title">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-header-row">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span></span>
            </div>

            {cart.map((item) => (
              <div className="cart-row" key={item.cartId}>
                <div className="cart-product">
                  <div className="cart-thumb" style={{ background: item.color }}>
                    {item.emoji}
                  </div>
                  <div>
                    <p className="cart-product-name">{item.name}</p>
                    {item.size && <p className="muted small">Size: {item.size}</p>}
                  </div>
                </div>
                <span>{currency(item.price)}</span>
                <div className="qty-control">
                  <button onClick={() => updateQty(item.cartId, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.cartId, 1)}>+</button>
                </div>
                <span className="bold">{currency(item.price * item.qty)}</span>
                <button
                  className="icon-btn danger"
                  onClick={() => removeFromCart(item.cartId)}
                  aria-label="Remove item"
                >
                  🗑
                </button>
              </div>
            ))}

            <button className="btn btn-outline danger" onClick={clearCart}>
              Clear Cart
            </button>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total Items</span>
              <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{currency(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{currency(shipping)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{currency(total)}</span>
            </div>
            <button className="btn btn-primary btn-block" onClick={() => navigate("/checkout")}>
              Checkout
            </button>
            <p className="secure-note">Secure Checkout</p>
          </div>
        </div>
      )}
    </div>
  );
}
