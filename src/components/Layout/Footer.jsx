
// // src/components/Layout/Footer.js
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import {faFacebookF,faTwitter,faInstagram
// } from '@fortawesome/free-brands-svg-icons';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-content">
//         <div className="footer-section">
//           <h3>TechEvent</h3>
//           <p>Your premier event management platform</p>
//         </div>

//         <div className="footer-section">
//           <h4>Quick Links</h4>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/events">Events</Link></li>
//             <li><Link to="/about">About Us</Link></li>
//             <li><Link to="/contact">Contact</Link></li>
//           </ul>
//         </div>

//         <div className="footer-section">
//           <h4>Legal</h4>
//           <ul>
//             <li><Link to="/privacy">Privacy Policy</Link></li>
//             <li><Link to="/terms">Terms of Service</Link></li>
//             <li><Link to="/cookies">Cookie Policy</Link></li>
//           </ul>
//         </div>

//         <div className="footer-section">
//           <h4>Contact Us</h4>
//           <p>Email: info@techevent.com</p>
//           <p>Phone: (123) 456-7890</p>
//           <div className="social-links">
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
//               <FontAwesomeIcon icon={faFacebookF} />
//             </a>
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
//               <FontAwesomeIcon icon={faTwitter} />
//             </a>
//             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//               <FontAwesomeIcon icon={faInstagram} />
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="footer-bottom">
//         <p>&copy; {new Date().getFullYear()} TechEvent. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// src/components/Layout/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>TechEvent</h3>
          <p>Your premier event management platform</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/cookies">Cookie Policy</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@techevent.com</p>
          <p>Phone: (123) 456-7890</p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TechEvent. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
