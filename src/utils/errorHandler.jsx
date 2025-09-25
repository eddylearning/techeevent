//    utils/errorHandler.js
export const handleError = (err, setError) => {
  if (err.response) {
    // Server responded with error status
    setError(err.response.data.msg || 'An error occurred');
  } else if (err.request) {
    // Request made but no response received
    setError('No response from server');
  } else {
    // Something happened in setting up the request
    setError('An error occurred');
  }
};

// src/utils/errorHandler.js
// export const handleError = (err, setError) => {
//   if (err.response) {
//     // Server responded with error status
//     const { status, data } = err.response;
    
//     switch (status) {
//       case 400:
//         setError(data.msg || 'Bad request. Please check your input.');
//         break;
//       case 401:
//         setError('Unauthorized. Please log in again.');
//         // Clear token and redirect to login
//         localStorage.removeItem('token');
//         window.location.href = '/login';
//         break;
//       case 403:
//         setError('You do not have permission to perform this action.');
//         break;
//       case 404:
//         setError('Resource not found.');
//         break;
//       case 500:
//         setError('Server error. Please try again later.');
//         break;
//       default:
//         setError(data.msg || 'An error occurred');
//     }
//   } else if (err.request) {
//     // Request made but no response received
//     setError('Network error. Please check your connection.');
//   } else {
//     // Something happened in setting up the request
//     setError('An error occurred');
//   }
// };

// // Alternative version that returns the error message instead of setting state
// export const getErrorMessage = (err) => {
//   if (err.response) {
//     const { status, data } = err.response;
    
//     switch (status) {
//       case 400:
//         return data.msg || 'Bad request. Please check your input.';
//       case 401:
//         return 'Unauthorized. Please log in again.';
//       case 403:
//         return 'You do not have permission to perform this action.';
//       case 404:
//         return 'Resource not found.';
//       case 500:
//         return 'Server error. Please try again later.';
//       default:
//         return data.msg || 'An error occurred';
//     }
//   } else if (err.request) {
//     return 'Network error. Please check your connection.';
//   } else {
//     return 'An error occurred';
//   }
// };
