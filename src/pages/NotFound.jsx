// pages/NotFound.js      
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => {
    return (
        <div className="not-found">
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Button as={Link} to="/">Go to Homepage</Button>

        </div>
    );
};

export default NotFound;
