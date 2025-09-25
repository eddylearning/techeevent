
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { eventAPI } from '../../services/api';
// import { handleApiError } from '../../services/api';
// import { paymentAPI } from '../../services/api';
// import { useAuth } from '../../hooks/useAuth';
// import { formatDate } from '../../utils/dateUtils';

// const Payment = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();
  
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [paymentProcessing, setPaymentProcessing] = useState(false);

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const response = await eventAPI.getEventById(id);
//         setEvent(response.data);
//       } catch (err) {
//         const apiError = handleApiError(err);
//         setError(apiError.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvent();
//   }, [id]);

//   const handlePayment = async () => {
//     setPaymentProcessing(true);
//     setError('');
    
//     try {
//       const paymentData = {
//         eventId: id,
//         userId: user._id,
//         amount: event.price
//       };
      
//       await paymentAPI.processPayment(paymentData);
//       alert('Payment successful! You are now registered for this event.');
//       navigate('/dashboard');
//     } catch (err) {
//       const apiError = handleApiError(err);
//       setError(apiError.message);
//     } finally {
//       setPaymentProcessing(false);
//     }
//   };

//   if (loading) return <div className="loading-spinner">Loading event details...</div>;
//   if (error) return <div className="error-message">{error}</div>;
//   if (!event) return <div className="error-message">Event not found</div>;

//   return (
//     <div className="payment-container">
//       <h2>Event Registration</h2>
      
//       <div className="event-summary">
//         <h3>{event.title}</h3>
//         <p><strong>Date:</strong> {formatDate(event.date)} at {event.time}</p>
//         <p><strong>Location:</strong> {event.location}</p>
//         <p><strong>Price:</strong> ${event.price}</p>
//       </div>
      
//       <div className="payment-form">
//         <h3>Payment Information</h3>
//         <div className="form-group">
//           <label>Card Number</label>
//           <input type="text" placeholder="1234 5678 9012 3456" />
//         </div>
//         <div className="form-row">
//           <div className="form-group">
//             <label>Expiry Date</label>
//             <input type="text" placeholder="MM/YY" />
//           </div>
//           <div className="form-group">
//             <label>CVV</label>
//             <input type="text" placeholder="123" />
//           </div>
//         </div>
//         <div className="form-group">
//           <label>Cardholder Name</label>
//           <input type="text" placeholder="John Doe" />
//         </div>
        
//         {error && <div className="error-message">{error}</div>}
        
//         <button 
//           onClick={handlePayment} 
//           disabled={paymentProcessing}
//           className="payment-button"
//         >
//           {paymentProcessing ? 'Processing...' : `Pay $${event.price}`}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Payment;


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { formatDate } from '../../utils/dateUtils';
import Button from '../ui/Button';

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { dispatch, setShowPaymentModal } = useCart();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventAPI.getEventById(id);
        setEvent(response.data);
        
        // Automatically add to cart and show payment modal
        if (isAuthenticated) {
          dispatch({ type: 'ADD_TO_CART', payload: response.data });
          setShowPaymentModal(true);
          // Redirect to events page after adding to cart
          navigate('/events');
        }
      } catch (err) {
        const apiError = handleApiError(err);
        setError(apiError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, isAuthenticated, dispatch, navigate, setShowPaymentModal]);

  const handleLoginRedirect = () => {
    navigate('/login', { state: { from: `/events/${id}/payment` } });
  };

  if (loading) return <div className="loading-spinner">Loading event details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!event) return <div className="error-message">Event not found</div>;

  if (!isAuthenticated) {
    return (
      <div className="payment-container">
        <h2>Login Required</h2>
        <p>Please login to register for this event.</p>
        <Button onClick={handleLoginRedirect}>
          Login to Register
        </Button>
      </div>
    );
  }

  // This will only show briefly before redirecting
  return (
    <div className="payment-container">
      <h2>Processing Registration</h2>
      <p>Adding {event.title} to your cart...</p>
    </div>
  );
};

export default Payment;