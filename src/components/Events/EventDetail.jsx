
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom'; // ✅ Link added
import { eventAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { formatDate } from '../../utils/dateUtils';
import Button from '../ui/Button';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { state, dispatch, setShowPaymentModal } = useCart();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cartError, setCartError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventAPI.getEventById(id);
        setEvent(response.data);
      } catch (err) {
        const apiError = handleApiError(err);
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // Check if event is in cart
  const isInCart = event && state.items.some(item => item._id === event._id);

  const handleRegister = () => {
    // Reset any previous cart errors
    setCartError('');
    
    console.log('Register button clicked');
    console.log('Is authenticated:', isAuthenticated);
    console.log('Event data:', event);
    
    if (!isAuthenticated) {
      console.log('User not authenticated, redirecting to login');
      navigate('/login', { state: { from: `/events/${id}` } });
      return;
    }

    if (!event) {
      console.error('Event data not available');
      setCartError('Event data not available');
      return;
    }

    try {
      // Try to access cart context
      // const { dispatch, setShowPaymentModal } = useCart();
      console.log('Cart context accessed successfully');
      
      // Add event to cart
      console.log('Adding event to cart:', event);
      dispatch({ type: 'ADD_TO_CART', payload: event });
      
      // Show payment modal
      console.log('Showing payment modal');
      setShowPaymentModal(true);
      
    } catch (error) {
      console.error('Error accessing cart context:', error);
      setCartError('Failed to add event to cart. Please try again.');
    }
  };

  const handleRemoveFromCart = () => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: event });
  };

  const handleViewCart = () => {
    setShowPaymentModal(true);
  };

  if (loading) return <div className="loading-spinner">Loading event details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!event) return <div className="error-message">Event not found</div>;

  return (
    <div className="event-detail">
      <div className="event-image">
        <img src={event.image || '/default-event.jpg'} alt={event.title} />
      </div>
      <div className="event-info">
        <h1>{event.title}</h1>
        <p className="event-date">{formatDate(event.date)} at {event.time}</p>
        <p className="event-location">{event.location}</p>
        <p className="event-price">KES {event.price}</p>
        <div className="event-description">
          <p>{event.description}</p>
        </div>
        
        <div className="event-actions">
          {isAuthenticated ? (
            isInCart ? (
              <>
                <Button onClick={handleRemoveFromCart} variant="secondary">
                  Remove from Cart
                </Button>
                <Button onClick={handleViewCart}>
                  View Cart
                </Button>
              </>
            ) : (
              <Button onClick={handleRegister}>
                Register
              </Button>
            )
          ) : (
            <Button as={Link} to="/login">
              Login to Register
            </Button>
          )}
          
          {cartError && (
            <div className="error-message" style={{ marginTop: '10px' }}>
              {cartError}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetail;