// import React from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// // import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
// import Spinner from '../ui/Spinner';

// const PrivateRoute = ({ children, requiredRole = null }) => {
//   const { user, loading, token } = useAuth();
//   const location = useLocation();

//   // Show loading spinner while checking auth status
//   if (loading) {
//     return <Spinner />;
//   }

//   // If not authenticated, redirect to login
//   if (!token || !user) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // If role is required, check if user has the required role
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   // If authenticated, render the component
//   return children;
// };

// export {PrivateRoute}
// export default PrivateRoute;

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Spinner from '../ui/Spinner';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading, token, hasRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Spinner />;
  }

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !hasRole(roles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default PrivateRoute;