import React, { useState, useEffect } from 'react';
import api from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await api.get('/foods');
      setFoods(res.data);
    } catch (error) {
      console.error('Failed to fetch foods:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (foodId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await api.post('/cart/add', { foodItemId: foodId, quantity: 1 });
      alert('Added to cart!');
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="text-center mt-8">Loading menu...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 style={{ margin: 0 }}>Our Menu</h1>
        <p className="text-muted">Discover our delicious offerings</p>
      </div>

      {foods.length === 0 ? (
        <div className="text-center text-muted mt-8">No food items available yet.</div>
      ) : (
        <div className="grid">
          {foods.map(food => (
            <div key={food.id} className="card">
              <div className="card-img-placeholder">
                {food.name.charAt(0)} Image
              </div>
              <div className="card-body">
                <h3 className="card-title">{food.name}</h3>
                <p className="card-text">{food.description}</p>
                <div className="card-footer">
                  <span className="card-price">${food.price.toFixed(2)}</span>
                  <button 
                    className="btn" 
                    onClick={() => addToCart(food.id)}
                    title="Add to Cart"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
