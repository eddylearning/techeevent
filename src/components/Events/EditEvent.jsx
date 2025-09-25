// //components/Events/EditEvent.js (updateevents)         
// import React, { useState, useEffect, useContext } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {  useAuth } from '../../context/AuthContext';
// import api from '../../services/api';

// const EditEvent = () => {
//   const { id } = useParams();
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [date, setDate] = useState('');
//   const [location, setLocation] = useState('');
//   const [isPaid, setIsPaid] = useState(false);
//   const [ticketPrice, setTicketPrice] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const { user , logout } = useAuth(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchEvent = async () => {
//       try {
//         const res = await api.get(`/events/${id}`);
//         const event = res.data;
        
//         // Check if user is authorized to update this event
//         if (event.createdBy._id !== user.id && user.role !== 'admin') {
//           setError('Not authorized to update this event');
//           return;
//         }
        
//         setTitle(event.title);
//         setDescription(event.description);
//         setDate(new Date(event.date).toISOString().slice(0, 16));
//         setLocation(event.location);
//         setIsPaid(event.isPaid);
//         setTicketPrice(event.ticketPrice);
//       } catch (err) {
//         setError('Failed to fetch event');
//       }
//     };

//     fetchEvent();
//   }, [id, user]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       await api.put(`/events/${id}`, {
//         title,
//         description,
//         date,
//         location,
//         isPaid,
//         ticketPrice: isPaid ? ticketPrice : 0
//       });

//       navigate.push(`/events/${id}`);
//     } catch (err) {
//       setError(err.response?.data?.msg || 'Failed to update event');
//       setLoading(false);
//     }
//   };

//   if (error) return <div className="error-message">{error}</div>;

//   return (
//     <div className="edit-event">
//       <h2>Edit Event</h2>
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
//           {loading ? 'Updating...' : 'Update Event'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default EditEvent;  


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import { useEventContext } from '../../hooks/useEvent';

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateEvent } = useEventContext();
  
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

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventAPI.getEventById(id);
        const event = response.data;
        setFormData({
          title: event.title,
          description: event.description,
          date: event.date,
          time: event.time,
          location: event.location,
          capacity: event.capacity,
          price: event.price
        });
      } catch (err) {
        const apiError = handleApiError(err);
        setError(apiError.message);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await updateEvent(id, formData);
      navigate('/events');
    } catch (err) {
      setError('Failed to update event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-event">
      <h2>Edit Event</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Event Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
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
          />
        </div>
        <div className="form-group">
          <label>Price (KSH)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Updating Event...' : 'Update Event'}
        </button>
      </form>
    </div>
  );
};

export default EditEvent;