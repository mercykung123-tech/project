import { Link } from 'react-router';

function FoodCard({ item, onAddToCart }) {
  return (
    <div className="card">
      <div className="card-icon">{item.icon}</div>
      <h3>{item.name}</h3>
      <p className="category">{item.category}</p>
      <p className="price">${item.price.toFixed(2)}</p>

      {!item.available ? (
        <span className="sold-out">Sold Out</span>
      ) : (
        <span className="in-stock">Available</span>
      )}

      <div className="card-actions">
        <Link to={`/menu/${item.id}`} className="btn-link">
          View details
        </Link>
        <button
          onClick={() => onAddToCart(item)}
          disabled={!item.available}
          className="btn-primary"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
