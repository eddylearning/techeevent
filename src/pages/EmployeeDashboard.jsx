import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useEventContext } from '../hooks/useEvent';
import { formatDate } from '../utils/dateUtils';
import Button from '../components/ui/Button';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { events } = useEventContext();

  // Filter events created by the current employee
  const employeeEvents = events.filter(event => event.createdBy === user._id);
  const upcomingEvents = employeeEvents.filter(event => new Date(event.date) > new Date());

  return (
    <div className="dashboard employee-dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <p>Manage your events and generate reports</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Events Created</h3>
          <p className="stat-number">{employeeEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <p className="stat-number">{upcomingEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Reports Generated</h3>
          <p className="stat-number">5</p> {/* You can make this dynamic if you have this data */}
        </div>
      </div>

      <div className="admin-actions">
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
      </div>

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

export default EmployeeDashboard;
