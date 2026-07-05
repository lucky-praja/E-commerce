export default function Rating({ value, reviews }) {
  return (
    <div className="rating">
      <span className="rating-star">★</span>
      <span className="rating-value">{value}</span>
      {reviews !== undefined && <span className="rating-count">({reviews})</span>}
    </div>
  );
}
