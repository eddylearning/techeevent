import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../hooks/useAuth';
import { initiateMpesaPayment } from '../../services/mpesaApi';
import Button from '../ui/Button';


const PaymentModal = () => {
  const { state, dispatch, showPaymentModal, setShowPaymentModal } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const modalRef = useRef();

  // Add effect to log modal state changes
  useEffect(() => {
    console.log('PaymentModal useEffect - showPaymentModal:', showPaymentModal);
  }, [showPaymentModal]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        console.log('Clicked outside modal');
        setShowPaymentModal(false);
      }
    };

    if (showPaymentModal) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPaymentModal, setShowPaymentModal]);

  // Close modal if cart becomes empty
  useEffect(() => {
    if (showPaymentModal && state.items.length === 0) {
      setShowPaymentModal(false);
    }
  }, [state.items.length, showPaymentModal, setShowPaymentModal]);

  const handleRemoveItem = (item) => {
    console.log('Removing item from cart:', item);
    dispatch({ type: 'REMOVE_FROM_CART', payload: item });
  };

  const handlePayment = async () => {
    console.log('handlePayment called');
    if (!isAuthenticated) {
      setError('Please login to make payments');
      return;
    }

    if (!phoneNumber) {
      setError('Please enter your phone number');
      return;
    }

    // Validate phone number format
    if (!/^2547\d{8}$/.test(phoneNumber)) {
      setError('Please enter a valid phone number in format 2547XXXXXXXX');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const paymentData = {
        phone: phoneNumber,
        amount: state.total,
        items: state.items,
        userId: user._id
      };
      //remeber to add alert for payment cancilation and resived
      await initiateMpesaPayment(paymentData);
      alert('Payment initiated! Please check your phone to complete the transaction.');
      dispatch({ type: 'CLEAR_CART' });
      setShowPaymentModal(false);
    } catch (err) {
      setError(err.message || 'Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    console.log('handleClose called');
    setShowPaymentModal(false);
  };

  // Debug log
  console.log('PaymentModal render - showPaymentModal:', showPaymentModal);

  if (!showPaymentModal) {
    console.log('Modal not shown because showPaymentModal is false');
    return null;
  }

  return (
    <div className="payment-modal-overlay">
      <div 
        ref={modalRef}
        className="payment-modal"
      >
        <div className="modal-header">
          <h2>Complete Your Registration</h2>
          <Button onClick={handleClose}>
            &times;
          </Button>
        </div>
        
        <div className="cart-summary">
          <h3>Event Summary</h3>
          {state.items.length === 0 ? (
            <p className="empty-cart-message">No events in cart</p>
          ) : (
            state.items.map(item => (
              <div key={item._id} className="cart-item">
                <div>
                  <div className="item-title">{item.title}</div>
                  <div className="item-price">KES {item.price}</div>
                </div>
                <Button
                  onClick={() => handleRemoveItem(item)}
                  className="remove-item-btn"
                  title="Remove from cart"
                >
                  ×
                </Button>
              </div>
            ))
          )}
          <div className="cart-total">
            <div>Total:</div>
            <div>KES {state.total}</div>
          </div>
        </div>
        
        <div className="payment-form">
          <h3>M-Pesa Payment</h3>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="2547XXXXXXXX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
            <small>Enter your M-Pesa number in format 2547XXXXXXXX</small>
          </div>
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          <div className="modal-actions">
            <Button
              onClick={handleClose}
              className="cancel-btn"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={loading || !phoneNumber || !isAuthenticated || state.items.length === 0}
              className="pay-btn"
            >
              {loading ? 'Processing...' : `Pay KES ${state.total}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;