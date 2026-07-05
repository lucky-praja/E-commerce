import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import { currency } from "./data.js";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);

  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="page container">
        <div className="empty-state">
          <h2 >Order placed ✅ </h2>
          <p>Thanks for shopping with ShopEase. A confirmation has been sent to your email.</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page container">
        <div className="empty-state">
          <p>Your cart is empty, so there's nothing to check out.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / <span>Checkout</span>
      </div>

      <h1 className="page-title">Checkout</h1>

      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <h2>Shipping Details</h2>
          <label>
            Full Name
            <input type="text" required placeholder="Jane Doe" />
          </label>
          <label>
            Address
            <input type="text" required placeholder="123 Market Street" />
          </label>
          <div className="form-row">
            <label>
              City
              <input type="text" required placeholder="Mumbai" />
            </label>
            <label>
              PIN Code
              <input type="text" required placeholder="400001" />
            </label>
          </div>
          <label>
            Phone
            <input type="tel" required placeholder="98765 43210" />
          </label>

          <button type="submit" className="btn btn-primary btn-block">
            Place Order
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.map((item) => (
            <div className="summary-row" key={item.cartId}>
              <span>
                {item.name} × {item.qty}
              </span>
              <span>{currency(item.price * item.qty)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Shipping</span>
            <span>{currency(shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{currency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
