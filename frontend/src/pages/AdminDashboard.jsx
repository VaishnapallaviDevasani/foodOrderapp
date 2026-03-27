import React, { useState, useEffect } from 'react';
import api from '../lib/axios';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('foods');
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // Forms
  const [editingFood, setEditingFood] = useState(null);
  const [foodForm, setFoodForm] = useState({ name: '', description: '', price: '' });

  useEffect(() => {
    if (activeTab === 'foods') fetchFoods();
    if (activeTab === 'orders') fetchOrders();
  }, [activeTab]);

  const fetchFoods = async () => {
    const res = await api.get('/foods');
    setFoods(res.data);
  };

  const fetchOrders = async () => {
    const res = await api.get('/admin/orders');
    setOrders(res.data);
  };

  // Food Management
  const handleFoodSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFood) {
        await api.put(`/admin/foods/${editingFood.id}`, foodForm);
      } else {
        await api.post('/admin/foods', foodForm);
      }
      setEditingFood(null);
      setFoodForm({ name: '', description: '', price: '' });
      fetchFoods();
    } catch (err) {
      alert('Error saving food');
    }
  };

  const editFood = (food) => {
    setEditingFood(food);
    setFoodForm({ name: food.name, description: food.description, price: food.price });
  };

  const deleteFood = async (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await api.delete(`/admin/foods/${id}`);
      fetchFoods();
    }
  };

  // Order Management
  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      fetchOrders();
    } catch (err) {
      alert('Error updating status');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
        <div className="flex gap-4">
          <button 
            className={`btn ${activeTab === 'foods' ? '' : 'btn-secondary'}`} 
            onClick={() => setActiveTab('foods')}
          >
            Manage Foods
          </button>
          <button 
            className={`btn ${activeTab === 'orders' ? '' : 'btn-secondary'}`} 
            onClick={() => setActiveTab('orders')}
          >
            Manage Orders
          </button>
        </div>
      </div>

      {activeTab === 'foods' && (
        <div className="grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
          <div className="card" style={{ height: 'fit-content' }}>
            <div className="card-body">
              <h3 style={{ margin: '0 0 1rem 0' }}>{editingFood ? 'Edit Food' : 'Add New Food'}</h3>
              <form onSubmit={handleFoodSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" className="form-control" value={foodForm.name} onChange={e => setFoodForm({...foodForm, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea className="form-control" value={foodForm.description} onChange={e => setFoodForm({...foodForm, description: e.target.value})} rows="3" required></textarea>
                </div>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input type="number" step="0.01" className="form-control" value={foodForm.price} onChange={e => setFoodForm({...foodForm, price: e.target.value})} required />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn" style={{ flex: 1 }}>{editingFood ? 'Update' : 'Add'}</button>
                  {editingFood && (
                    <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setEditingFood(null); setFoodForm({name: '', description: '', price: ''}); }}>Cancel</button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="table-container" style={{ margin: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foods.map(food => (
                  <tr key={food.id}>
                    <td>
                      <div style={{ fontWeight: 500 }}>{food.name}</div>
                      <div className="text-muted" style={{ fontSize: '0.8rem' }}>{food.description}</div>
                    </td>
                    <td>${food.price.toFixed(2)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }} onClick={() => editFood(food)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }} onClick={() => deleteFood(food.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {foods.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center text-muted">No foods found. Add some!</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.user?.name || 'Unknown'} ({order.user?.email || 'Unknown'})</td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                  <td style={{ fontWeight: 700 }}>${order.totalAmount.toFixed(2)}</td>
                  <td>
                    <span style={{ 
                      padding: '0.3rem 0.6rem', 
                      borderRadius: '12px', 
                      fontSize: '0.8rem', 
                      fontWeight: 600,
                      backgroundColor: order.status === 'DELIVERED' ? 'rgba(16, 185, 129, 0.2)' : order.status === 'PREPARING' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(251, 146, 60, 0.2)',
                      color: order.status === 'DELIVERED' ? '#10b981' : order.status === 'PREPARING' ? '#eab308' : '#fb923c'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <select 
                      className="form-control" 
                      style={{ width: 'auto', padding: '0.3rem' }}
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="PLACED">Placed</option>
                      <option value="PREPARING">Preparing</option>
                      <option value="DELIVERED">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
