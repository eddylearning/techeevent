
import React, { useState } from 'react';
import { authAPI } from '../../services/api';
import { handleApiError } from '../../services/api';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      await authAPI.forgotPassword(email);
      setMessage('Password reset email sent. Please check your inbox.');
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container, forgot-password-container">
      <h2>Forgot Password</h2>
      {message && <Alert type="success" message={message} />}
      {error && <Alert type="error" message={error} />}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <Button 
          type="submit"
          disabled={loading}
          loading={loading}
        >
          {loading ? <Spinner /> : 'Reset Password'}
        </Button>
      </form>
    </div>
  );
};

export default ForgotPassword;