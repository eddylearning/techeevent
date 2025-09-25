// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { authAPI, setAuthToken, clearAuthToken } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem('token'));
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (token) {
//       setAuthToken(token);
      
//       authAPI.getCurrentUser()
//         .then(response => {
//           setUser(response.data);
//         })
//         .catch(() => {
//           clearAuthToken();
//           setToken(null);
//         })
//         .finally(() => setLoading(false));
//     } else {
//       setLoading(false);
//     }
//   }, [token]);

//       //login function
//   const login = async (email, password) => {
//     try {
//       const response = await authAPI.login({ email, password });
//       const { token, user } = response.data;
//       localStorage.setItem('token', token);
//       setAuthToken(token);
//       setToken(token);
//       setUser(user);
//       return { success: true };
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Login failed' 
//       };
//     }
//   };
//              // reg function
//   const register = async (name, email, password, role) => {
//     try {
//       const response = await authAPI.register({ name, email, password, role });
//       const { token, user } = response.data;
//       localStorage.setItem('token', token);
//       setAuthToken(token);
//       setToken(token);
//       setUser(user);
//       return { success: true };
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Registration failed' 
//       };
//     }
//   };

//        //logout function
//   const logout = () => {
//     clearAuthToken();
//     setToken(null);
//     setUser(null);
//   };

//   // Role-based permission check
//   const hasRole = (requiredRole) => {
//     if (!user) return false;
    
//     // Handle single role check
//     if (typeof requiredRole === 'string') {
//       return user.role === requiredRole;
//     }
    
//     // Handle multiple roles (array)
//     if (Array.isArray(requiredRole)) {
//       return requiredRole.includes(user.role);
//     }
    
//     return false;
//   };

//   const value = {
//     user,
//     token,
//     login,
//     register,
//     logout,
//     loading,
//     hasRole
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthContext;


// Import React and necessary hooks
import React, { createContext, useState, useEffect } from 'react';
// Import API utilities to handle authentication
import { authAPI, userAPI, setAuthToken, clearAuthToken } from '../services/api'; // Add userAPI here
//  Create the AuthContext
const AuthContext = createContext();

//  Create the AuthProvider to wrap your app with authentication logic
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // holds user data
  const [token, setToken] = useState(localStorage.getItem('token')); // token from local storage
  const [loading, setLoading] = useState(true); // loading state while checking auth

  //  On mount or token change, validate and fetch current user
  useEffect(() => {
    if (token) {
      setAuthToken(token); // set token in API headers
      
      authAPI.getCurrentUser()
        .then(response => {
          setUser(response.data); // set current user data
        })
        .catch(() => {
          clearAuthToken(); // clear invalid token
          setToken(null);
        })
        .finally(() => setLoading(false)); // done loading
    } else {
      setLoading(false);
    }
  }, [token]);

  //  Login function
  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token); // store token in localStorage
      setAuthToken(token); // set token in API headers
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  //  Register function
  const register = async (name, email, password, role) => {
    try {
      const response = await authAPI.register({ name, email, password, role });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setAuthToken(token);
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed' 
      };
    }
  };


// Add profile photo upload function
const uploadProfilePhoto = async (formData) => {
  try {
    const response = await userAPI.uploadProfilePhoto(formData);
    setUser(response.data);
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.message || 'Failed to upload profile photo' 
    };
  }
};
  
// Add get current user function
const getCurrentUser = async () => {
  try {
    const response = await userAPI.getCurrentUser();
    setUser(response.data);
    return { success: true, user: response.data };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.message || 'Failed to get user data' 
    };
  }
};


  //  Logout function
  const logout = () => {
    clearAuthToken(); // clear token from API headers
    setToken(null);
    setUser(null);
  };

  //  Role-based access check utility
  const hasRole = (requiredRole) => {
    if (!user) return false;

    if (typeof requiredRole === 'string') {
      return user.role === requiredRole;
    }

    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(user.role);
    }

    return false;
  };

  //  Context value provided to consumers
  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
    hasRole,
    uploadProfilePhoto,
    getCurrentUser
  };

  return (
    //  Only render children after loading is complete
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

//  Named export — required for useAuth hook and testing
export { AuthContext };

//  Default export — in case you need to import the context directly
export default AuthContext;
