import { CATEGORIES } from "./data.js";

export default function Sidebar({ activeCategory, onCategoryChange, sort, onSortChange }) {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-heading">Categories</h3>
      <ul className="sidebar-list">
        {CATEGORIES.map((c) => (
          <li key={c}>
            <button
              className={`sidebar-link ${activeCategory === c ? "active" : ""}`}
              onClick={() => onCategoryChange(c)}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>

      <h3 className="sidebar-heading">Sort By</h3>
      <select
        className="sidebar-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>

      <h3 className="sidebar-heading">Price Range</h3>
      <input type="range" min="0" max="100000" className="sidebar-range" />
      <div className="sidebar-range-labels">
        <span>₹0</span>
        <span>₹100000</span>
      </div>
      <button className="btn btn-primary btn-block">Apply</button>
    </aside>
  );
}
