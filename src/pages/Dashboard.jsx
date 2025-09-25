//                            //pages/Dashboard.js
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';
// import { useEvents } from '../hooks/useEvents';

// const Dashboard = () => {
//   const { user } = useContext(AuthContext);
//   const { events, loading } = useEvents();

//   // Get upcoming events
//   const upcomingEvents = events.filter(event => new Date(event.date) > new Date());

//   return (
//     <div className="dashboard">
//       <h1>Dashboard</h1>
//       <div className="welcome-message">
//         <h2>Welcome, {user.name}!</h2>
//         <p>You are logged in as a {user.role}.</p>
//       </div>

//       <div className="dashboard-section">
//         <h3>Upcoming Events</h3>
//         {loading ? (
//           <p>Loading events...</p>
//         ) : upcomingEvents.length === 0 ? (
//           <p>No upcoming events.</p>
//         ) : (
//           <div className="event-list">
//             {upcomingEvents.slice(0, 3).map(event => (
//               <div key={event._id} className="event-card">
//                 <h4>{event.title}</h4>
//                 <p>{new Date(event.date).toLocaleDateString()}</p>
//                 <p>{event.location}</p>
//                 <Link to={`/events/${event._id}`} className="btn btn-sm">
//                   View Details
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}
//         <Link to="/events" className="btn">View All Events</Link>
//       </div>

//       {(user.role === 'admin' || user.role === 'employee') && (
//         <div className="dashboard-section">
//           <h3>Admin Functions</h3>
//           <div className="admin-actions">
//             <Link to="/events/create" className="btn btn-primary">
//               Create New Event
//             </Link>
//             <Link to="/reports" className="btn btn-secondary">
//               Generate Reports
//             </Link>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;  

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useEventContext } from '../hooks/useEvent';
import { formatDate } from '../utils/dateUtils';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const { user } = useAuth();
  const { events } = useEventContext();

  // Get user's registered events (mock data for now)
  const registeredEvents = events.slice(0, 2);
  
  // Get upcoming events
  const upcomingEvents = events
    .filter(event => new Date(event.date) > new Date())
    .slice(0, 3);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <p>Here's what's happening with your events</p>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Registered Events</h3>
          <p className="stat-number">{registeredEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <p className="stat-number">{upcomingEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Events Created</h3>
          <p className="stat-number">0</p>
        </div>
      </div>
      
      <div className="dashboard-sections">
        <div className="section">
          <div className="section-header">
            <h2>Your Registered Events</h2>
            <Link to="/events" className="view-all">View All</Link>
          </div>
          
          {registeredEvents.length > 0 ? (
            <div className="event-list">
              {registeredEvents.map(event => (
                <div key={event._id} className="event-item">
                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <p>{formatDate(event.date)} at {event.time}</p>
                  </div>
                  <Link to={`/events/${event._id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p>You haven't registered for any events yet.</p>
          )}
        </div>
        
        <div className="section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <Button as={Link} to="/events" variant="link">View All</Button>
          </div>
          
          {upcomingEvents.length > 0 ? (
            <div className="event-list">
              {upcomingEvents.map(event => (
                <div key={event._id} className="event-item">
                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <p>{formatDate(event.date)} at {event.time}</p>
                  </div>
                  
                <Button as={Link} to={`/events/${event._id}`}>View Details</Button>    
                </div>
              ))}
            </div>
          ) : (
            <p>No upcoming events at the moment.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;