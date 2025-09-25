
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useEventContext } from '../context/EventContext';
// import { formatDate } from '../utils/dateUtils';
// import Button from '../components/ui/Button';
// import Alert from '../components/ui/Alert';
// import Spinner from '../components/ui/Spinner'; 
// import ParticlesBackground from '../components/Layout/ParticlesBackground';


// const Home = () => {
//   const { events, loading, error } = useEventContext();

//   // Get upcoming events (first 3)
//   const upcomingEvents = events
//     .filter(event => new Date(event.date) > new Date())
//     .slice(0, 3);

//   return (
//     <div className="home">
//       <div className="hero">
//         <div className="hero-content">
//           <h1>Welcome to TechEvent</h1>
//           <p>Your premier event management platform</p>
//           <div className="hero-buttons">
//             <Button as={Link} to="/events">Browse Events</Button>
//             <Button as={Link} to="/register">Sign Up</Button>
//           </div>
//         </div>
//       </div>
      
//       <div className="features">
//         <div className="feature">
//           <h3>Discover Events</h3>
//           <p>Find exciting events happening in your area</p>
//         </div>
//         <div className="feature">
//           <h3>Easy Registration</h3>
//           <p>Quick and secure registration process</p>
//         </div>
//         <div className="feature">
//           <h3>Manage Events</h3>
//           <p>Create and manage your own events</p>
//         </div>
//       </div>
      
//       <div className="upcoming-events">
//         <h2>Upcoming Events</h2>
//         {loading ? (
//           <Spinner />
//         ) : error ? (
//           <Alert type="error" message={error} />
//         ) : upcomingEvents.length > 0 ? (
//           <div className="events-grid">
//             {upcomingEvents.map(event => (
//               <div key={event._id} className="event-card">
//                 <div className="event-image">
//                   <img src={event.image || '/default-event.jpg'} alt={event.title} />
//                 </div>
//                 <div className="event-details">
//                   <h3>{event.title}</h3>
//                   <p className="event-date">{formatDate(event.date)}</p>
//                   <p className="event-location">{event.location}</p>
//                   <Button as={Link} to={`/events/${event._id}`}>
//                     View Details
//                   </Button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p>No upcoming events at the moment</p>
//         )}
        
//         <div className="view-all">
//           <Button as={Link} to="/events">View All Events</Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;


import React from 'react';
import { Link } from 'react-router-dom';
import { useEventContext } from '../context/EventContext';
import { formatDate } from '../utils/dateUtils';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import Spinner from '../components/ui/Spinner';
import ParticlesBackground from '../components/Layout/ParticlesBackground';

const Home = () => {
  const { events, loading, error } = useEventContext();
  
  // Get upcoming events (first 3)
  const upcomingEvents = events
    .filter(event => new Date(event.date) > new Date())
    .slice(0, 3);

  return (
    <div className="home">
      <div className="hero">
        <ParticlesBackground />
        <div className="hero-content">
          <h1>Welcome to TechEvent</h1>
          <p>Your premier event management platform</p>
          <div className="hero-buttons">
            <Button as={Link} to="/events">Browse Events</Button>
            <Button as={Link} to="/register">Sign Up</Button>
          </div>
        </div>
      </div>
      
      <div className="features">
        <div className="feature">
          <h3>Discover Events</h3>
          <p>Find exciting events happening in your area</p>
        </div>
        <div className="feature">
          <h3>Easy Registration</h3>
          <p>Quick and secure registration process</p>
        </div>
        <div className="feature">
          <h3>Manage Events</h3>
          <p>Create and manage your own events</p>
        </div>
      </div>
      
      <div className="upcoming-events">
        <h2>Upcoming Events</h2>
        {loading ? (
          <Spinner />
        ) : error ? (
          <Alert type="error" message={error} />
        ) : upcomingEvents.length > 0 ? (
          <div className="events-grid">
            {upcomingEvents.map(event => (
              <div key={event._id} className="event-card">
                <div className="event-image">
                  <img src={event.image || '/default-event.jpg'} alt={event.title} />
                </div>
                <div className="event-details">
                  <h3>{event.title}</h3>
                  <p className="event-date">{formatDate(event.date)}</p>
                  <p className="event-location">{event.location}</p>
                  <Button as={Link} to={`/events/${event._id}`}>
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No upcoming events at the moment</p>
        )}
        
        <div className="view-all">
          <Button as={Link} to="/events">View All Events</Button>
        </div>
      </div>
    </div>
  );
};

export default Home;