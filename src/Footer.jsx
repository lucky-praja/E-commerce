export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-logo">ShopEase</p>
          <p className="footer-text">Everyday essentials, delivered with ease.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li>All Products</li>
            <li>New Arrivals</li>
            <li>Best Sellers</li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>Contact Us</li>
            <li>Shipping Info</li>
            <li>Returns</li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
    </footer>
  );
}
