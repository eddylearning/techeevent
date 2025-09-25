
// // src/components/Auth/ResetPassword.js
// import React, { useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { authAPI } from '../../services/api';
// import { handleApiError } from '../../services/api';
// import Button from '../ui/Button';
// import Spinner from '../ui/Spinner';
// import Alert from '../ui/Alert';

// const ResetPassword = () => {
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { token } = useParams();
//   const navigate = useNavigate();

//   const validatePassword = () => {
//     // Password length validation
//     if (password.length < 8) {
//       setError('Password must be at least 8 characters long');
//       return false;
//     }
    
//     // Password complexity validation
//     if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
//       setError('Password must contain uppercase, lowercase, and number');
//       return false;
//     }

//     // Password match validation
//     if (password !== confirmPassword) {
//       setError('Passwords do not match');
//       return false;
//     }
    
//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Clear previous messages
//     setError('');
//     setMessage('');
    
//     // Validate password before API call
//     if (!validatePassword()) return;
    
//     setLoading(true);
    
//     try {
//       // Using the enhanced API call structure
//       const response = await authAPI.resetPassword(token, password);
      
//       setMessage(response.data.message || 'Password reset successfully');
      
//       // Redirect to login after 2 seconds
//       setTimeout(() => {
//         navigate('/login');
//       }, 2000);
//     } catch (err) {
//       const apiError = handleApiError(err);
//       setError(apiError.message || 'Invalid or expired token');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>
        
//         {/* Success Message */}
//         {message && (
//           <Alert type="success" message={message} className="mb-4" />
//         )}
        
//         {/* Error Message */}
//         {error && (
//           <Alert type="error" message={error} className="mb-4" />
//         )}
        
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//               New Password
//             </label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               disabled={loading}
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
//             />
//           </div>
          
//           <div>
//             <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
//               Confirm Password
//             </label>
//             <input
//               id="confirmPassword"
//               type="password"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               required
//               disabled={loading}
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
//             />
//           </div>
          
//           <Button
//             type="submit"
//             disabled={loading}
//             loading={loading}
//             className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center"
//           >
//             {loading ? (
//               <>
//                 <Spinner size="small" className="mr-2" />
//                 Resetting...
//               </>
//             ) : (
//               'Reset Password'
//             )}
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ResetPassword;

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import Alert from '../ui/Alert';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useParams();
  const navigate = useNavigate();

  const validatePassword = () => {
    // Password length validation
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    
    // Password complexity validation
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      setError('Password must contain uppercase, lowercase, and number');
      return false;
    }
    
    // Password match validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous messages
    setError('');
    setMessage('');
    
    // Validate password before API call
    if (!validatePassword()) return;
    
    setLoading(true);
    
    try {
      const response = await authAPI.resetPassword(token, password);
      setMessage(response.data.message || 'Password reset successfully');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message || 'Invalid or expired token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>
        
        {/* Success Message */}
        {message && (
          <Alert type="success" message={message} className="mb-4" />
        )}
        
        {/* Error Message */}
        {error && (
          <Alert type="error" message={error} className="mb-4" />
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
            <p className="mt-1 text-xs text-gray-500">
              Must be at least 8 characters with uppercase, lowercase, and number
            </p>
          </div>
          
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
          </div>
          
          <Button
            type="submit"
            disabled={loading}
            loading={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center"
          >
            {loading ? (
              <>
                <Spinner size="small" className="mr-2" />
                Resetting...
              </>
            ) : (
              'Reset Password'
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;