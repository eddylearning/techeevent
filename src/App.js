// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import { EventProvider } from './context/EventContext';
// import { CartProvider } from './context/CartContext';
// import Navbar from './components/Layout/Navbar';
// import Sidebar from './components/Layout/Sidebar';
// import Footer from './components/Layout/Footer';
// import Home from './pages/Home';
// import Dashboard from './pages/Dashboard';
// import NotFound from './pages/NotFound';
// import Unauthorized from './pages/Unauthorized';
// import Login from './components/Auth/Login';
// import Register from './components/Auth/Register';
// import ForgotPassword from './components/Auth/ForgotPassword';
// import ResetPassword from './components/Auth/ResetPassword';
// import EventList from './components/Events/EventList';
// import EventDetail from './components/Events/EventDetail';
// import CreateEvent from './components/Events/CreateEvent';
// import EditEvent from './components/Events/EditEvent';
// import Report from './components/Reports/Report';
// import AdminPanel from './pages/AdminPanel';
// import EmployeeDashboard from './pages/EmployeeDashboard';
// import PrivateRoute from './components/PrivateRoute/PrivateRoute';
// import Payment from './components/Events/Payment';
// import PaymentModal from './components/Events/PaymentModal';
// import Profile from './components/User/Profile';
// import TestCart from './components/TestCart';
// import Contact from './pages/ContactUs'
// import './App.css';
// import TestModal from './components/TestModal';
// import TestAuth from './components/TestAuth';
// // import '@fortawesome/fontawesome-free/css/all.min.css';
// import '@fortawesome/fontawesome-free/css/all.min.css'; // 

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <EventProvider>
//           <CartProvider>
//             <div className="app-container">
//               <Navbar />
//               <div className="main-content">
//                 <Sidebar />
//                 <div className="content">
//                   <Routes>
//                     {/* Public Routes */}
//                     <Route path="/" element={<Home />} />
//                     <Route path="/login" element={<Login />} />
//                     <Route path="/register" element={<Register />} />
//                     <Route path="/forgot-password" element={<ForgotPassword />} />
//                     <Route path="/Contact" element={<ContactUs />} />
//                     <Route path="/reset-password/:token" element={<ResetPassword />} />
//                     <Route path="/events" element={<EventList />} />
//                     <Route path="/events/:id" element={<EventDetail />} />
//                     <Route path="/events/:id/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
//                     <Route path="/test-cart" element={<TestCart />} />
//                     <Route path="/test-modal" element={<TestModal />} />
//                     <Route path="/test-auth" element={<TestAuth />} />
//                     <Route path="/unauthorized" element={<Unauthorized />} />

//                     {/* Private Routes */}
//                     <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
//                     <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
//                     <Route path="/employee/dashboard" element={<PrivateRoute roles="employee"><EmployeeDashboard /></PrivateRoute>} />
//                     <Route path="/admin" element={<PrivateRoute roles="admin"><AdminPanel /></PrivateRoute>} />
//                     <Route path="/events/create" element={<PrivateRoute roles={['admin', 'employee']}><CreateEvent /></PrivateRoute>} />
//                     <Route path="/events/edit/:id" element={<PrivateRoute roles={['admin', 'employee']}><EditEvent /></PrivateRoute>} />
//                     <Route path="/reports" element={<PrivateRoute roles={['admin', 'employee']}><Report /></PrivateRoute>} />

//                     {/* Catch-all Route */}
//                     <Route path="*" element={<NotFound />} />
//                   </Routes>
//                 </div>
//               </div>
//               <Footer />
//             </div>
//             {/* PaymentModal should be rendered at the root level, outside the app-container */}
//             <PaymentModal />
//           </CartProvider>
//         </EventProvider>
//       </AuthProvider>
//     </Router>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import EventList from './components/Events/EventList';
import EventDetail from './components/Events/EventDetail';
import CreateEvent from './components/Events/CreateEvent';
import EditEvent from './components/Events/EditEvent';
import Report from './components/Reports/Report';
import AdminPanel from './pages/AdminPanel';
import EmployeeDashboard from './pages/EmployeeDashboard';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Payment from './components/Events/Payment';
import PaymentModal from './components/Events/PaymentModal';
import Profile from './components/User/Profile';
import TestCart from './components/TestCart';
import ContactUs from './pages/ContactUs'; // Fixed import name
import './App.css';
import TestModal from './components/TestModal';
import TestAuth from './components/TestAuth';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <EventProvider>
          <CartProvider>
            <div className="app-container">
              <Navbar />
              <div className="main-content">
                <Sidebar />
                <div className="content">
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/contact" element={<ContactUs />} /> {/* Fixed route path and component name */}
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                    <Route path="/events" element={<EventList />} />
                    <Route path="/events/:id" element={<EventDetail />} />
                    <Route path="/events/:id/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
                    <Route path="/test-cart" element={<TestCart />} />
                    <Route path="/test-modal" element={<TestModal />} />
                    <Route path="/test-auth" element={<TestAuth />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />

                    {/* Private Routes */}
                    <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path="/employee/dashboard" element={<PrivateRoute roles="employee"><EmployeeDashboard /></PrivateRoute>} />
                    <Route path="/admin" element={<PrivateRoute roles="admin"><AdminPanel /></PrivateRoute>} />
                    <Route path="/events/create" element={<PrivateRoute roles={['admin', 'employee']}><CreateEvent /></PrivateRoute>} />
                    <Route path="/events/edit/:id" element={<PrivateRoute roles={['admin', 'employee']}><EditEvent /></PrivateRoute>} />
                    <Route path="/reports" element={<PrivateRoute roles={['admin', 'employee']}><Report /></PrivateRoute>} />

                    {/* Catch-all Route */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </div>
              </div>
              <Footer />
            </div>
            {/* PaymentModal should be rendered at the root level, outside the app-container */}
            <PaymentModal />
          </CartProvider>
        </EventProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;