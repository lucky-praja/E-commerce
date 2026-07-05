import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Rating from "./Rating.jsx";
import { PRODUCTS, currency } from "./data.js";
import { useCart } from "./CartContext.jsx";
import { useWishlist } from "./WishlistContext.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => String(p.id) === id);

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [size, setSize] = useState(product?.sizes ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="page container">
        <p>Product not found.</p>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  const discount = product.mrp
    ? Math.round((1 - product.price / product.mrp) * 100)
    : null;

  return (
    <div className="page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
        <span>{product.name}</span>
      </div>

      <div className="product-details">
        <div className="product-details-gallery">
          <div className="thumbnail-column">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`thumbnail ${i === 0 ? "active" : ""}`}
                style={{ background: product.color }}
              >
                {product.image ? (
                  <img src={product.image} alt={product.name} className="thumbnail-img" />
                ) : (
                  product.emoji
                )}
              </div>
            ))}
          </div>
          <div className="main-image" style={{ background: product.color }}>
            {product.image ? (
              <img src={product.image} alt={product.name} className="main-image-img" />
            ) : (
              <span>{product.emoji}</span>
            )}
          </div>
        </div>

        <div className="product-details-info">
          <h1>{product.name}</h1>
          <p className="muted">{product.category}</p>

          <div className="product-details-meta">
            <Rating value={product.rating} />
            <span className="muted">({product.reviews} Reviews)</span>
            <span className="in-stock">● In Stock</span>
          </div>

          <div className="product-details-price">
            <span className="price-large">{currency(product.price)}</span>
            {product.mrp && (
              <>
                <span className="mrp">{currency(product.mrp)}</span>
                <span className="discount">{discount}% OFF</span>
              </>
            )}
          </div>

          <p className="product-details-description">
            {product.description ||
              "A great addition to your collection, built for everyday comfort and reliability."}
          </p>

          {product.sizes && (
            <div className="option-group">
              <p className="option-label">Size</p>
              <div className="option-row">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`option-pill ${size === s ? "selected" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="option-group">
            <p className="option-label">Quantity</p>
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="product-details-actions">
            <button
              className="btn btn-primary"
              onClick={() => {
                addToCart(product, qty, size);
                navigate("/cart");
              }}
            >
              &#128722; Add to Cart
            </button>
            <button
              className={`btn btn-outline ${isWishlisted(product.id) ? "active" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              {isWishlisted(product.id) ? "♥ Wishlisted" : "♡ Add to Wishlist"}
            </button>
          </div>

          <div className="product-details-full-desc">
            <h3>Description</h3>
            <p>{product.fullDescription || product.description || "Details coming soon."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}