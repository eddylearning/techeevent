import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Unauthorized = () => {
  return (
    <div className="unauthorized">
      <h1>Unauthorized Access</h1>
      <p>You don't have permission to access this page.</p>
      <Button as={Link} to="/dashboard">Go to Dashboard</Button>

    </div>
  );
};

export default Unauthorized;