import React, { useState, useEffect } from 'react';
import api from '../lib/axios';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await api.put('/cart/update', { cartItemId, quantity: newQuantity });
      fetchCart();
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      await api.delete(`/cart/remove/${cartItemId}`);
      fetchCart();
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  };

  const placeOrder = async () => {
    try {
      setOrdering(true);
      await api.post('/orders/place');
      alert('Order placed successfully');
      navigate('/orders');
    } catch (error) {
      console.error('Failed to place order:', error);
      alert('Failed to place order (cart probably empty)');
      setOrdering(false);
    }
  };

  if (loading) return <div className="text-center mt-8">Loading cart...</div>;

  const totalAmount = cart?.items?.reduce((total, item) => total + (item.foodItem.price * item.quantity), 0) || 0;

  return (
    <div>
      <h1 className="mb-4">Your Cart</h1>
      
      {!cart || !cart.items || cart.items.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <ShoppingBag size={48} className="text-muted" style={{ margin: '0 auto 1rem' }} />
          <h3 className="mb-2">Your cart is empty</h3>
          <p className="text-muted mb-4">Looks like you haven't added any delicious food yet.</p>
          <button className="btn" onClick={() => navigate('/')}>Browse Menu</button>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map(item => (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{item.foodItem.name}</div>
                  </td>
                  <td>${item.foodItem.price.toFixed(2)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button className="btn btn-secondary" style={{ padding: '0.2rem 0.5rem' }} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500 }}>${(item.foodItem.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-danger" style={{ padding: '0.4rem 0.6rem' }} onClick={() => removeItem(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)' }}>
            <div>
              <span className="text-muted" style={{ marginRight: '0.5rem' }}>Total Amount:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>${totalAmount.toFixed(2)}</span>
            </div>
            <button className="btn" onClick={placeOrder} disabled={ordering}>
              {ordering ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
