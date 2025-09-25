// // components/events/CreateEvent.js
// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AuthContext, useAuth } from '../../context/AuthContext';
// import api from '../../services/api';

// const CreateEvent = () => {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [date, setDate] = useState('');
//   const [location, setLocation] = useState('');
//   const [isPaid, setIsPaid] = useState(false);
//   const [ticketPrice, setTicketPrice] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
// //   const { user } = useContext(AuthContext);
// const { user, logout} =useAuth
//   const Navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       await api.post('/events', {
//         title,
//         description,
//         date,
//         location,
//         isPaid,
//         ticketPrice: isPaid ? ticketPrice : 0
//       });

//       history.push('/events');
//     } catch (err) {
//       setError(err.response?.data?.msg || 'Failed to create event');
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="create-event">
//       <h2>Create Event</h2>
//       {error && <div className="error-message">{error}</div>}
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="title">Title</label>
//           <input
//             type="text"
//             id="title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="description">Description</label>
//           <textarea
//             id="description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           ></textarea>
//         </div>
//         <div className="form-group">
//           <label htmlFor="date">Date</label>
//           <input
//             type="datetime-local"
//             id="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="location">Location</label>
//           <input
//             type="text"
//             id="location"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>
//             <input
//               type="checkbox"
//               checked={isPaid}
//               onChange={(e) => setIsPaid(e.target.checked)}
//             />
//             Paid Event
//           </label>
//         </div>
//         {isPaid && (
//           <div className="form-group">
//             <label htmlFor="ticketPrice">Ticket Price ($)</label>
//             <input
//               type="number"
//               id="ticketPrice"
//               value={ticketPrice}
//               onChange={(e) => setTicketPrice(e.target.value)}
//               min="0"
//               step="0.01"
//               required
//             />
//           </div>
//         )}
//         <button type="submit" disabled={loading}>
//           {loading ? 'Creating...' : 'Create Event'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateEvent;  


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useEventContext } from '../../hooks/useEvent';
// import { useAuth } from '../../hooks/useAuth';

// const CreateEvent = () => {
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     date: '',
//     time: '',
//     location: '',
//     capacity: 0,
//     price: 0
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   const { addEvent } = useEventContext();
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
    
//     try {
//       // Add organizer info from authenticated user
//       const eventData = {
//         ...formData,
//         organizer: user._id,
//         organizerName: user.name
//       };
      
//       await addEvent(eventData);
//       navigate('/events');
//     } catch (err) {
//       setError('Failed to create event. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="create-event">
//       <h2>Create New Event</h2>
//       {error && <div className="error-message">{error}</div>}
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Event Title</label>
//           <input
//             type="text"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Description</label>
//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             required
//           ></textarea>
//         </div>
//         <div className="form-group">
//           <label>Date</label>
//           <input
//             type="date"
//             name="date"
//             value={formData.date}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Time</label>
//           <input
//             type="time"
//             name="time"
//             value={formData.time}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Location</label>
//           <input
//             type="text"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Capacity</label>
//           <input
//             type="number"
//             name="capacity"
//             value={formData.capacity}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Price ($)</label>
//           <input
//             type="number"
//             name="price"
//             value={formData.price}
//             onChange={handleChange}
//             min="0"
//             step="0.01"
//             required
//           />
//         </div>
//         <button type="submit" disabled={loading}>
//           {loading ? 'Creating Event...' : 'Create Event'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateEvent;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventContext } from '../../context/EventContext';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    capacity: 0,
    price: 0
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { addEvent } = useEventContext();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const eventData = {
        ...formData,
        organizer: user._id,
        organizerName: user.name
      };
      
      await addEvent(eventData);
      navigate('/events');
    } catch (err) {
      setError('Failed to create event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event">
      <h2>Create New Event</h2>
      {error && <Alert type="error" message={error} />}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Event Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            disabled={loading}
          ></textarea>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Capacity</label>
          <input
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Price ($)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
            disabled={loading}
          />
        </div>
        <Button 
          type="submit"
          disabled={loading}
        >
          {loading ? <Spinner /> : 'Create Event'}
        </Button>
      </form>
    </div>
  );
};

export default CreateEvent;
