import React, { useState, useEffect } from 'react';
import api from '../lib/axios';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/user');
      setOrders(res.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'PLACED': return 'var(--primary)';
      case 'PREPARING': return '#eab308';
      case 'DELIVERED': return 'var(--success)';
      default: return 'var(--text-muted)';
    }
  };

  if (loading) return <div className="text-center mt-8">Loading orders...</div>;

  return (
    <div>
      <h1 className="mb-8">Order History</h1>
      
      {orders.length === 0 ? (
        <div className="text-center text-muted mt-8">You haven't placed any orders yet.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order.id} className="card">
              <div className="card-body" style={{ padding: '1.5rem' }}>
                <div className="flex justify-between items-center mb-4" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0' }}>Order #{order.id}</h3>
                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div style={{ 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: '20px', 
                    fontSize: '0.85rem', 
                    fontWeight: 600,
                    backgroundColor: `${getStatusColor(order.status)}20`,
                    color: getStatusColor(order.status),
                    border: `1px solid ${getStatusColor(order.status)}50` 
                  }}>
                    {order.status}
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Items</h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {order.items.map(item => (
                      <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                        <span>{item.quantity}x {item.foodItem.name}</span>
                        <span className="text-muted">${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between items-center" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontWeight: 500 }}>Total Price</span>
                  <span style={{ color: 'var(--primary)', fontSize: '1.25rem', fontWeight: 700 }}>
                    ${order.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
