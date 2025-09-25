// import { useState, useEffect } from 'react';
// import { eventAPI } from '../services/api';
// import { formatDate } from '../utils/dateUtils';

// const useEvents = () => {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const response = await eventAPI.getAllEvents();
//         // Format dates for display
//         const formattedEvents = response.data.map(event => ({
//           ...event,
//           formattedDate: formatDate(event.date),
//           formattedDateTime: `${formatDate(event.date)} at ${event.time}`
//         }));
//         setEvents(formattedEvents);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEvents();
//   }, []);

//   return { events, loading, error };
// };

// export default useEvents;

import { useContext } from 'react';
import { EventContext } from '../context/EventContext';

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEventContext must be used within an EventProvider');
  }
  return context;
};