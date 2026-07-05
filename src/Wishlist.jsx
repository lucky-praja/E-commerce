import { Link } from "react-router-dom";
import { useWishlist } from "./WishlistContext.jsx";
import { useCart } from "./CartContext.jsx";
import { currency } from "./data.js";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <span>Wishlist</span>
      </div>

      <h1 className="page-title">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <p>Your wishlist is empty.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/products/${product.id}`}>
                <div className="product-card-image" style={{ background: product.color }}>
                  <span>{product.emoji}</span>
                </div>
              </Link>
              <div className="product-card-body">
                <h3 className="product-card-name">{product.name}</h3>
                <p className="price">{currency(product.price)}</p>
                <div className="wishlist-actions">
                  <button className="btn btn-primary" onClick={() => addToCart(product)}>
                   &#128722; Add to Cart
                  </button>
                  <button
                    className="btn btn-outline danger"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
