
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../hooks/useAuth';
// import Button from '../ui/Button';

// const Navbar = () => {
//   const { user, logout, hasRole } = useAuth();

//   return (
//     <nav className="navbar">
//       <div className="navbar-brand">
//         <Link to="/">TechEvents</Link>
//       </div>
      
//       <div className="navbar-menu">
//         {user ? (
//           <>
//             <div className="user-info">
//               <span>{user.name} ({user.role})</span>
//             </div>
            
//             {/* Admin Links */}
//             {hasRole('admin') && (
//               <Link to="/admin" className="nav-link">Admin Panel</Link>
//             )}
            
//             {/* Employee Links */}
//             {hasRole('employee') && (
//               <Link to="/employee/dashboard" className="nav-link">Employee Dashboard</Link>
//             )}
            
//             {/* Common Links */}
//             <Link to="/dashboard" className="nav-link">Dashboard</Link>
//             <Link to="/events" className="nav-link">Events</Link>
            
//             {/* Employee & Admin Links */}
//             {hasRole(['employee', 'admin']) && (
//               <Link to="/reports" className="nav-link">Reports</Link>
//             )}
            
//             <Button onClick={logout} className="logout-btn">
//               Logout
//             </Button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className="nav-link">Login</Link>
//             <Link to="/register" className="nav-link">Register</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart} from '../../context/CartContext'
import Button from '../ui/Button';

const Navbar = () => {
  const { user, logout, hasRole } = useAuth();
  const { state, setShowPaymentModal } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-brand">
          <Link to="/">TechEvents</Link>
        </div>
        
        <Button className="mobile-menu-toggle" onClick={toggleMenu}>
          ☰
        </Button>
        
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/dashboard" className="nav-link" onClick={toggleMenu}>Dashboard</Link>
          <Link to="/events" className="nav-link" onClick={toggleMenu}>Events</Link>
          
          {hasRole(['admin', 'employee']) && (
            <Link to="/reports" className="nav-link" onClick={toggleMenu}>Reports</Link>
          )}
          
          {hasRole('admin') && (
            <Link to="/admin" className="nav-link" onClick={toggleMenu}>Admin Panel</Link>
          )}
          
          {hasRole('employee') && (
            <Link to="/employee/dashboard" className="nav-link" onClick={toggleMenu}>Employee Dashboard</Link>
          )}

           {user ? (
            <>
              <div className="user-info">
                <span>{user.name} ({user.role})</span>
              </div>
              
              {/* Cart Indicator */}
              <div 
                className="cart-indicator"
                onClick={() => {
                  setShowPaymentModal(true);
                  closeMenu();
                }}
              >
                <span className="cart-icon">🛒</span>
                {state.items.length > 0 && (
                  <span className="cart-count">{state.items.length}</span>
                )}
              </div>
              
              <Button onClick={logout} className="logout-btn">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="nav-link" onClick={closeMenu}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

          
          {/* {user && (
            <div className="user-info">
              <span>{user.name} ({user.role})</span>
              <Button onClick={logout} className="logout-btn">
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}; */}

export default Navbar;