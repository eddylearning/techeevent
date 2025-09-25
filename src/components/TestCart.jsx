import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../hooks/useAuth';

const TestCart = () => {
  const { state, dispatch, setShowPaymentModal } = useCart();
  const { isAuthenticated } = useAuth();

  const testAddToCart = () => {
    const testEvent = {
      _id: 'test123',
      title: 'Test Event',
      price: 1000,
      description: 'This is a test event'
    };
    
    console.log('Test add to cart');
    dispatch({ type: 'ADD_TO_CART', payload: testEvent });
  };

  const testShowModal = () => {
    console.log('Test show modal');
    setShowPaymentModal(true);
  };

  return (
    <div className="test-cart">
      <h2>Cart Context Test</h2>
      <p>Is authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
      <p>Cart items: {state.items.length}</p>
      <p>Cart total: {state.total}</p>
      
      <button onClick={testAddToCart}>Add Test Event</button>
      <button onClick={testShowModal}>Show Modal</button>
      
      <h3>Cart Items:</h3>
      <ul>
        {state.items.map(item => (
          <li key={item._id}>
            {item.title} - KES {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TestCart;
