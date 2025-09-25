
// import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';

// const CartContext = createContext();

// const cartReducer = (state, action) => {
//   console.log('Cart reducer action:', action);
  
//   switch (action.type) {
//     case 'ADD_TO_CART':
//       // Check if event already in cart
//       const existingItem = state.items.find(item => item._id === action.payload._id);
//       if (existingItem) {
//         console.log('Event already in cart');
//         return state; // Event already in cart
//       }
      
//       // Validate payload
//       if (!action.payload || !action.payload._id) {
//         console.error('Invalid event payload');
//         return state;
//       }
      
//       console.log('Adding new event to cart');
//       return {
//         ...state,
//         items: [...state.items, action.payload],
//         total: state.total + (action.payload.price || 0)
//       };
//     case 'REMOVE_FROM_CART':
//       return {
//         ...state,
//         items: state.items.filter(item => item._id !== action.payload._id),
//         total: state.total - (action.payload.price || 0)
//       };
//     case 'CLEAR_CART':
//       return { items: [], total: 0 };
//     default:
//       return state;
//   }
// };

// export const CartProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });
//   const [showPaymentModal, setShowPaymentModal] = useState(false);

//   // Add useEffect to log modal state changes
//   useEffect(() => {
//     console.log('Payment modal state changed:', showPaymentModal);
//   }, [showPaymentModal]);

//   console.log('CartProvider state:', state);
//   console.log('CartProvider showPaymentModal:', showPaymentModal);

//   return (
//     <CartContext.Provider value={{ state, dispatch, showPaymentModal, setShowPaymentModal }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error('useCart must be used within a CartProvider');
//   }
//   return context;
// };

import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  console.log('Cart reducer action:', action);
  
  switch (action.type) {
    case 'ADD_TO_CART':
      // Check if event already in cart
      const existingItem = state.items.find(item => item._id === action.payload._id);
      if (existingItem) {
        console.log('Event already in cart');
        return state; // Event already in cart
      }
      
      // Validate payload
      if (!action.payload || !action.payload._id) {
        console.error('Invalid event payload');
        return state;
      }
      
      console.log('Adding new event to cart');
      return {
        ...state,
        items: [...state.items, action.payload],
        total: state.total + (action.payload.price || 0)
      };
    case 'REMOVE_FROM_CART':
      const itemToRemove = state.items.find(item => item._id === action.payload._id);
      if (!itemToRemove) {
        console.log('Item not found in cart');
        return state;
      }
      
      console.log('Removing event from cart');
      return {
        ...state,
        items: state.items.filter(item => item._id !== action.payload._id),
        total: state.total - (itemToRemove.price || 0)
      };
    case 'CLEAR_CART':
      return { items: [], total: 0 };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Add useEffect to log modal state changes
  useEffect(() => {
    console.log('CartProvider useEffect - showPaymentModal:', showPaymentModal);
  }, [showPaymentModal]);

  console.log('CartProvider state:', state);
  console.log('CartProvider showPaymentModal:', showPaymentModal);

  return (
    <CartContext.Provider value={{ state, dispatch, showPaymentModal, setShowPaymentModal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};