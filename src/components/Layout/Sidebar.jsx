
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';

// const Sidebar = () => {
//   const { hasRole } = useAuth();
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   return (
//     <>
//       <button className="sidebar-toggle" onClick={toggleSidebar}>
//         ☰ Menu
//       </button>
//       <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
//         <div className="sidebar-header">
//           <h2>TechEvents</h2>
//         </div>
//         <ul className="sidebar-menu">
//           <li>
//             <Link to="/dashboard" onClick={toggleSidebar}>
//               <i className="fas fa-tachometer-alt"></i> Dashboard
//             </Link>
//           </li>
//           <li>
//             <Link to="/events" onClick={toggleSidebar}>
//               <i className="fas fa-calendar-alt"></i> Events
//             </Link>
//           </li>
          
//           {hasRole(['employee', 'admin']) && (
//             <>
//               <li>
//                 <Link to="/events/create" onClick={toggleSidebar}>
//                   <i className="fas fa-plus-circle"></i> Create Event
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/reports" onClick={toggleSidebar}>
//                   <i className="fas fa-chart-bar"></i> Reports
//                 </Link>
//               </li>
//             </>
//           )}
          
//           {hasRole('admin') && (
//             <li>
//               <Link to="/admin" onClick={toggleSidebar}>
//                 <i className="fas fa-user-shield"></i> Admin Panel
//               </Link>
//             </li>
//           )}
          
//           {hasRole('employee') && (
//             <li>
//               <Link to="/employee/dashboard" onClick={toggleSidebar}>
//                 <i className="fas fa-user-tie"></i> Employee Dashboard
//               </Link>
//             </li>
//           )}
//         </ul>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = () => {
  const { hasRole, user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const sidebar = document.querySelector('.sidebar');
      const toggleButton = document.querySelector('.sidebar-toggle');
      
      if (isSidebarOpen && 
          sidebar && 
          !sidebar.contains(e.target) && 
          !toggleButton.contains(e.target)) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSidebarOpen]);

  // Close sidebar on window resize if it becomes too large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Sidebar toggle button - only visible on mobile */}
      <button 
        className="sidebar-toggle" 
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
        aria-expanded={isSidebarOpen}
      >
        <i className="fas fa-bars"></i>
      </button>
      
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <h2>TechEvents</h2>
          <button 
            className="sidebar-close" 
            onClick={toggleSidebar}
            aria-label="Close sidebar"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <ul className="sidebar-menu">
          <li>
            <Link to="/dashboard" onClick={toggleSidebar}>
              <i className="fas fa-tachometer-alt"></i> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/events" onClick={toggleSidebar}>
              <i className="fas fa-calendar-alt"></i> Events
            </Link>
          </li>
          
          {hasRole(['employee', 'admin']) && (
            <>
              <li>
                <Link to="/events/create" onClick={toggleSidebar}>
                  <i className="fas fa-plus-circle"></i> Create Event
                </Link>
              </li>
              <li>
                <Link to="/reports" onClick={toggleSidebar}>
                  <i className="fas fa-chart-bar"></i> Reports
                </Link>
              </li>
            </>
          )}
          
          {hasRole('admin') && (
            <li>
              <Link to="/admin" onClick={toggleSidebar}>
                <i className="fas fa-user-shield"></i> Admin Panel
              </Link>
            </li>
          )}
          
          {hasRole('employee') && (
            <li>
              <Link to="/employee/dashboard" onClick={toggleSidebar}>
                <i className="fas fa-user-tie"></i> Employee Dashboard
              </Link>
            </li>
          )}
          
          <li>
            <Link to="/profile" onClick={toggleSidebar} className="profile-link">
              {user?.profilePhoto ? (
                <img src={user.profilePhoto} alt="Profile" />
              ) : (
                <i className="fas fa-user"></i>
              )}
              My Profile
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;