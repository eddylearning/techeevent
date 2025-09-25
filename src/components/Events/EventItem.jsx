
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// import { useCart } from '../../context/CartContext';
// import { formatDate } from '../../utils/dateUtils';
// import Button from '../ui/Button';

// const EventItem = ({ event }) => {
//   const { hasRole, isAuthenticated } = useAuth();
//   const { dispatch, setShowPaymentModal } = useCart(); // ✅ moved here

//   const handleRegister = () => {
//     // Check if user is authenticated
//     if (!isAuthenticated) {
//       alert('Please login to register for events');
//       return;
//     }

//     // Validate event object
//     if (!event || !event._id) {
//       console.error('Invalid event object');
//       return;
//     }

//     // Add event to cart
//     dispatch({ type: 'ADD_TO_CART', payload: event });
//     setShowPaymentModal(true);
//   };

//   return (
//     <div className="event-card">
//       <div className="event-image">
//         <img src={event.image || '/default-event.jpg'} alt={event.title} />
//       </div>
//       <div className="event-details">
//         <h3>{event.title}</h3>
//         <p className="event-date">{formatDate(event.date)} at {event.time}</p>
//         <p className="event-location">{event.location}</p>
//         <p className="event-description">{event.description.substring(0, 100)}...</p>
//         <p className="event-price">KES {event.price}</p>

//         <div className="event-actions">
//           <Button as={Link} to={`/events/${event._id}`}>
//             View Details
//           </Button>

//           {hasRole(['admin', 'employee']) && (
//             <Button as={Link} to={`/events/edit/${event._id}`}>
//               Edit
//             </Button>
//           )}

//           {isAuthenticated ? (
//             <Button onClick={handleRegister}>
//               Register
//             </Button>
//           ) : (
//             <Button as={Link} to="/login">
//               Login to Register
//             </Button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventItem;

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { formatDate } from '../../utils/dateUtils';
import Button from '../ui/Button';

const EventItem = ({ event }) => {
  const { hasRole, isAuthenticated } = useAuth();
  const { state, dispatch } = useCart();

  // Check if event is in cart
  const isInCart = state.items.some(item => item._id === event._id);

  const handleRegister = () => {
    if (!isAuthenticated) {
      alert('Please login to register for events');
      return;
    }

    dispatch({ type: 'ADD_TO_CART', payload: event });
  };

  const handleRemoveFromCart = () => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: event });
  };

  return (
    <div className="event-card">
      <div className="event-image">
        <img src={event.image || '/default-event.jpg'} alt={event.title} />
      </div>
      <div className="event-details">
        <h3>{event.title}</h3>
        <p className="event-date">{formatDate(event.date)} at {event.time}</p>
        <p className="event-location">{event.location}</p>
        <p className="event-description">{event.description.substring(0, 100)}...</p>
        <p className="event-price">KES {event.price}</p>
        
        <div className="event-actions">
          <Button as={Link} to={`/events/${event._id}`}>
            View Details
          </Button>
          
          {hasRole(['admin', 'employee']) && (
            <Button as={Link} to={`/events/edit/${event._id}`}>
              Edit
            </Button>
          )}
          
          {isAuthenticated ? (
            isInCart ? (
              <Button onClick={handleRemoveFromCart} variant="secondary">
                Remove from Cart
              </Button>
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
        </div>
      </div>
    </div>
  );
};

export default EventItem;
