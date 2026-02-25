import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layouts/PublicLayout';
import DashboardLayout from './components/layouts/DashboardLayout';

// Public Pages
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Booking from './pages/public/Booking';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Team from './pages/public/Team';
import Gallery from './pages/public/Gallery';

// Auth
import Login from './pages/auth/Login';

// Dashboard Pages
import AdminDashboard from './pages/dashboard/admin/AdminDashboard';
import Bookings from './pages/dashboard/admin/Bookings';
import Customers from './pages/dashboard/admin/Customers';
import ServicesAdmin from './pages/dashboard/admin/Services';
import Settings from './pages/dashboard/admin/Settings';
import Employees from './pages/dashboard/admin/Employees';
import EmployeeDashboard from './pages/dashboard/employee/EmployeeDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Team />} />
          <Route path="/gallery" element={<Gallery />} />
        </Route>

        {/* Auth Route */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/bookings" element={<Bookings />} />
          <Route path="admin/customers" element={<Customers />} />
          <Route path="admin/services" element={<ServicesAdmin />} />
          <Route path="admin/settings" element={<Settings />} />
          <Route path="admin/employees" element={<Employees />} />
          
          <Route path="employee" element={<EmployeeDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}
