import React, { useState } from 'react';
import { authAPI } from '../services/api';
import Button from './ui/Button';

const TestAuth = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testAuth = async () => {
    setLoading(true);
    try {
      const response = await authAPI.getCurrentUser();
      setResult({
        success: true,
        user: response.data
      });
    } catch (error) {
      setResult({
        success: false,
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const testPayment = async () => {
    setLoading(true);
    try {
      const paymentData = {
        phone: '254712345678',
        amount: 1000,
        items: [{
          _id: 'test123',
          title: 'Test Event',
          price: 1000
        }]
      };
      
      const response = await fetch('http://localhost:5000/api/payments/mpesa/initiate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(paymentData)
      });
      
      const data = await response.json();
      setResult({
        success: response.ok,
        data
      });
    } catch (error) {
      setResult({
        success: false,
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Authentication Test</h2>
      <Button onClick={testAuth} disabled={loading}>
        Test Auth
      </Button>
      <Button onClick={testPayment} disabled={loading}>
        Test Payment
      </Button>
      
      {result && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5' }}>
          <h3>Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default TestAuth;
