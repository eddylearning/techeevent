
import React, { createContext, useState, useEffect, useContext } from 'react';
import { eventAPI } from '../services/api';
import { handleApiError } from '../services/api';

const EventContext = createContext();

const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await eventAPI.getAllEvents();
        setEvents(res.data);
        setLoading(false);
      } catch (err) {
        const apiError = handleApiError(err);
        setError(apiError.message);
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const addEvent = async (eventData) => {
    try {
      const res = await eventAPI.createEvent(eventData);
      setEvents([...events, res.data]);
      return res.data;
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
      throw err;
    }
  };

  const updateEvent = async (id, eventData) => {
    try {
      const res = await eventAPI.updateEvent(id, eventData);
      setEvents(events.map(event => event._id === id ? res.data : event));
      return res.data;
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
      throw err;
    }
  };

  const deleteEvent = async (id) => {
    try {
      await eventAPI.deleteEvent(id);
      setEvents(events.filter(event => event._id !== id));
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
      throw err;
    }
  };

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        error,
        addEvent,
        updateEvent,
        deleteEvent
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

// ✅ Custom hook to consume context
const useEventContext = () => useContext(EventContext);

// ✅ Export context, provider, and custom hook
export { EventContext, EventProvider, useEventContext };

