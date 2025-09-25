
// import { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
  
//   return {
//     ...context,
//     isAuthenticated: !!context.user, // Add isAuthenticated property
//     hasRole: (roles) => {
//       if (!context.user) return false;
//       if (Array.isArray(roles)) {
//         return roles.includes(context.user.role);
//       }
//       return context.user.role === roles;
//     }
//   };
// };

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  console.log('useAuth context:', context);
  console.log('User:', context.user);
  console.log('Is authenticated:', !!context.user);
  
  return {
    ...context,
    isAuthenticated: !!context.user, // Add isAuthenticated property
    hasRole: (roles) => {
      if (!context.user) return false;
      if (Array.isArray(roles)) {
        return roles.includes(context.user.role);
      }
      return context.user.role === roles;
    }
  };
};