import { Link, NavLink } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import { useWishlist } from "./WishlistContext.jsx";

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🛒</span>
          <h3>ShopEase</h3>
        </Link>
        <div className="navbar-search">
          <input  class="search"type="text" placeholder="Search for products..." />
          <button aria-label="Search">🔍</button>
        </div>

        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
            Products
          </NavLink>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="navbar-icons">
          <Link to="/cart" className="navbar-icon-btn">
            🛒 Cart
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <Link to="/wishlist" className="navbar-icon-btn">
            ♡ Wishlist
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </Link>
          <span className="navbar-icon-btn"></span>
        </div>
      </div>
    </header>
  );
}
