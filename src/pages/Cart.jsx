import { useState } from 'react';
import { Link } from 'react-router';

function Cart({ cart, onUpdateQty, onRemove, onClearCart }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = 'Phone must be 9 to 10 digits.';
    }
    if (!pickupTime) {
      newErrors.pickupTime = 'Please select a pickup time.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmittedOrder({ name: name.trim(), time: pickupTime });
      onClearCart();
      setName('');
      setPhone('');
      setPickupTime('');
    }
  };

  if (submittedOrder) {
    return (
      <div className="success-box">
        <h2>Thank you, {submittedOrder.name}! Your order will be ready at {submittedOrder.time}.</h2>
        <Link to="/menu" className="btn-link">
          Order More
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/menu" className="btn-link">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <span className="cart-item-icon">{item.icon}</span>
              <div>
                <strong>{item.name}</strong>
                <p>${item.price.toFixed(2)} each</p>
              </div>
            </div>
            <div className="cart-item-controls">
              <button onClick={() => onUpdateQty(item.id, -1)} className="btn-qty">
                −
              </button>
              <span className="qty">{item.qty}</span>
              <button onClick={() => onUpdateQty(item.id, 1)} className="btn-qty">
                +
              </button>
              <span className="subtotal">${(item.price * item.qty).toFixed(2)}</span>
              <button onClick={() => onRemove(item.id)} className="btn-remove">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="cart-total">Total: ${totalPrice.toFixed(2)}</h2>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <h2>Order Details</h2>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0123456789"
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="pickupTime">Pickup time</label>
          <select
            id="pickupTime"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select a time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && <p className="error-text">{errors.pickupTime}</p>}
        </div>

        <button type="submit" className="btn-primary btn-lg">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Cart;
