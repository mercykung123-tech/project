import { useParams, Link } from 'react-router';
import { menu } from '../data/menu';

function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const item = menu.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <div className="detail-card">
        <h2>Item not found</h2>
        <Link to="/menu" className="btn-link">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="detail-card">
      <div className="detail-icon">{item.icon}</div>
      <h1>{item.name}</h1>
      <p className="category">Category: {item.category}</p>
      <p className="price">Price: ${item.price.toFixed(2)}</p>

      {!item.available && <p className="sold-out">Sold Out</p>}

      <div className="detail-actions">
        <button
          onClick={() => onAddToCart(item)}
          disabled={!item.available}
          className="btn-primary"
        >
          Add to Cart
        </button>
        <Link to="/menu" className="btn-link">
          Back to Menu
        </Link>
      </div>
    </div>
  );
}

export default FoodDetail;
