import { useState } from 'react';
import { menu } from '../data/menu';
import FoodCard from '../components/FoodCard';

function Menu({ onAddToCart }) {
  const [search, setSearch] = useState('');

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      <h1>Our Menu</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search food by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredMenu.length === 0 ? (
        <p className="empty-message">No food found</p>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
