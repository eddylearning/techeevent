// import React from 'react';
// // import { useAuth } from '../../context/AuthContext';
// import { useAuth } from '../hooks/useAuth';
// import Button from '../components/ui/Button'

// const AdminPanel = () => {
//   const { user } = useAuth();

//   return (
//     <div className="admin-panel">
//       <h1>Admin Panel</h1>
//       <p>Welcome, {user.name} (Admin)</p>
      
//        <div className="admin-actions">
//         <div className="action-card">
//           <h3>User Management</h3>
//           <p>Manage all users in the system</p>
//           <Button>Manage Users</Button> {/* ✅ Updated */}
//         </div>
        
//         <div className="action-card">
//           <h3>System Settings</h3>
//           <p>Configure system-wide settings</p>
//           <Button>Settings</Button> {/* ✅ Updated */}
//         </div>
        
//         <div className="action-card">
//           <h3>Analytics</h3>
//           <p>View system analytics and reports</p>
//           <Button>View Analytics</Button> {/* ✅ Updated */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;


import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useEventContext } from '../hooks/useEvent';
import { formatDate } from '../utils/dateUtils';
import Button from '../components/ui/Button';

const AdminPanel = () => {
  const { user } = useAuth();
  const { events } = useEventContext();

  // Filter events created by admin user (if applicable)
  const adminEvents = events.filter(event => event.createdBy === user._id);
  const upcomingEvents = adminEvents.filter(event => new Date(event.date) > new Date());

  return (
    <div className="admin-panel dashboard">
      <div className="dashboard-header">
        <h1>Admin Panel</h1>
        <p>Welcome, {user.name} (Admin)</p>
      </div>

      {/* Admin + Employee Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Events Created</h3>
          <p className="stat-number">{adminEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <p className="stat-number">{upcomingEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Reports Generated</h3>
          <p className="stat-number">5</p> {/* Adjust as needed */}
        </div>
      </div>

      {/* Admin Actions (Extended) */}
      <div className="admin-actions">
        {/* Employee-like Actions */}
        <div className="action-card">
          <h3>Create New Event</h3>
          <p>Plan and publish new events</p>
          <Button as={Link} to="/events/create">Create Event</Button>
        </div>

        <div className="action-card">
          <h3>Generate Reports</h3>
          <p>Download event reports you manage</p>
          <Button as={Link} to="/reports">View Reports</Button>
        </div>

        {/* Admin-only Actions */}
        <div className="action-card">
          <h3>User Management</h3>
          <p>Manage all users in the system</p>
          <Button>Manage Users</Button>
        </div>

        <div className="action-card">
          <h3>System Settings</h3>
          <p>Configure system-wide settings</p>
          <Button>Settings</Button>
        </div>

        <div className="action-card">
          <h3>Analytics</h3>
          <p>View system analytics and reports</p>
          <Button>View Analytics</Button>
        </div>
      </div>

      {/* Upcoming Events List (like employee dashboard) */}
      <div className="dashboard-sections">
        <div className="section">
          <h2>Your Upcoming Events</h2>
          {upcomingEvents.length ? (
            <div className="event-list">
              {upcomingEvents.map(event => (
                <div key={event._id} className="event-item">
                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <p>{formatDate(event.date)} at {event.time}</p>
                  </div>
                  <Button as={Link} to={`/events/${event._id}`}>
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p>No upcoming events.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
