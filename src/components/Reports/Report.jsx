
import React, { useState } from 'react';
import { reportAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';

const Report = () => {
  const [reportType, setReportType] = useState('events');
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: ''
  });
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const generateReport = async () => {
    setLoading(true);
    setError('');
    
    try {
      let response;
      switch (reportType) {
        case 'events':
          response = await reportAPI.getEventStatistics();
          break;
        case 'revenue':
          response = await reportAPI.getRevenueReport(filters);
          break;
        case 'attendance':
          response = await reportAPI.getAttendanceReport(filters.eventId);
          break;
        default:
          throw new Error('Invalid report type');
      }
      
      setReportData(response.data);
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-container">
      <h2>Generate Reports</h2>
      
      <div className="report-controls">
        <div className="form-group">
          <label>Report Type</label>
          <select 
            value={reportType} 
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="events">Event Statistics</option>
            <option value="revenue">Revenue Report</option>
            <option value="attendance">Attendance Report</option>
          </select>
        </div>
        
        {(reportType === 'revenue' || reportType === 'attendance') && (
          <>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
              />
            </div>
          </>
        )}
        
        {reportType === 'attendance' && (
          <div className="form-group">
            <label>Event ID</label>
            <input
              type="text"
              name="eventId"
              value={filters.eventId || ''}
              onChange={handleFilterChange}
            />
          </div>
        )}
        
        <Button 
          onClick={generateReport}
          disabled={loading}
        >
          {loading ? <Spinner /> : 'Generate Report'}
        </Button>
      </div>
      
      {error && <Alert type="error" message={error} />}
      
      {reportData && (
        <div className="report-results">
          <div className="report-header">
            <h3>Report Results</h3>
          </div>
          
          <div className="report-data">
            {/* Render report data based on type */}
            {reportType === 'events' && (
              <div className="event-stats">
                <div className="stat-item">
                  <h4>Total Events</h4>
                  <p>{reportData.totalEvents}</p>
                </div>
                <div className="stat-item">
                  <h4>Upcoming Events</h4>
                  <p>{reportData.upcomingEvents}</p>
                </div>
                <div className="stat-item">
                  <h4>Past Events</h4>
                  <p>{reportData.pastEvents}</p>
                </div>
              </div>
            )}
            
            {reportType === 'revenue' && (
              <div className="revenue-report">
                <div className="stat-item">
                  <h4>Total Revenue</h4>
                  <p>KSH{reportData.totalRevenue}</p>
                </div>
                <div className="stat-item">
                  <h4>Average Revenue per Event</h4>
                  <p>KSH{reportData.averageRevenue}</p>
                </div>
              </div>
            )}
            
            {reportType === 'attendance' && (
              <div className="attendance-report">
                <h4>Event Attendance</h4>
                <p>Total Attendees: {reportData.totalAttendees}</p>
                <p>Attendance Rate: {reportData.attendanceRate}%</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Report;