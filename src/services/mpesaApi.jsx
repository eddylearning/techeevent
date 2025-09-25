// import axios from 'axios';

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// export const initiateMpesaPayment = async (paymentData) => {
//   try {
//     const response = await axios.post(`${API_URL}/payments/mpesa/initiate`, paymentData);
//     return response.data;
//   } catch (error) {
//     const message = error.response?.data?.message || 'Payment initiation failed';
//     throw new Error(message);
//   }
// };

// export const checkPaymentStatus = async (transactionId) => {
//   try {
//     const response = await axios.get(`${API_URL}/payments/mpesa/status/${transactionId}`);
//     return response.data;
//   } catch (error) {
//     const message = error.response?.data?.message || 'Failed to check payment status';
//     throw new Error(message);
//   }
// };


import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with auth headers
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const initiateMpesaPayment = async (paymentData) => {
  try {
    console.log('Initiating M-Pesa payment with data:', paymentData);
    const response = await api.post('/payments/mpesa/initiate', paymentData);
    console.log('Payment initiation response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Payment initiation error:', error.response);
    const message = error.response?.data?.message || 'Payment initiation failed';
    throw new Error(message);
  }
};

export const checkPaymentStatus = async (transactionId) => {
  try {
    const response = await api.get(`/payments/mpesa/status/${transactionId}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to check payment status';
    throw new Error(message);
  }
};