// // src/components/Events/EventList.js
// import React from 'react';
// import { useEventContext } from '../../hooks/useEvent';
// import EventItem from './EventItem';
// import Button from '../ui/Button'; // Import from your UI folder
// import Spinner from '../ui/Spinner';
// import Alert from '../ui/Alert';

// const EventList = () => {
//   const { events, loading, error } = useEventContext();

//   if (loading) return <Spinner />; // Use your Spinner
//   if (error) return <Alert type="error" message={error} />; // Use your Alert

//   return (
//     <div className="event-list">
//       <h2>Upcoming Events</h2>
//       {events.length === 0 ? (
//         <p>No events found</p>
//       ) : (
//         <div className="events-grid">
//           {events.map(event => (
//             <EventItem key={event._id} event={event} />
//           ))}
//         </div>
//       )}
//       <div className="event-list-actions">
//         <Button to="/events/create">Create New Event</Button>
//       </div>
//     </div>
//   );
// };

// export default EventList;

import React from 'react';
import { useEventContext } from '../../context/EventContext';
import EventItem from './EventItem';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';

const EventList = () => {
  const { events, loading, error } = useEventContext();

  if (loading) return <Spinner />;
  if (error) return <Alert type="error" message={error} />;

  return (
    <div className="event-list">
      <h2>Upcoming Events</h2>
      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        <div className="events-grid">
          {events.map(event => (
            <EventItem key={event._id} event={event} />
          ))}
        </div>
      )}
      <div className="event-list-actions">
        <Button to="/events/create">Create New Event</Button>
      </div>
    </div>
  );
};

export default EventList;