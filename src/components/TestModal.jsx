import React, { useState } from 'react';
import Button from './ui/Button';

const TestModal = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h2>Modal Test</h2>
      <Button onClick={() => setShowModal(true)}>
        Show Test Modal
      </Button>

      {showModal && (
        <div className="payment-modal-overlay">
          <div className="payment-modal">
            <h2>Test Modal</h2>
            <p>This is a test modal to verify rendering works.</p>
            <Button onClick={() => setShowModal(false)}>
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestModal;
