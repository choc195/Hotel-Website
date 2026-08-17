import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PaymentReturn from './pages/PaymentReturn';
import AdminLayout from './admin/components/AdminLayout';
import Login from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import BookingList from './admin/pages/BookingList';
import BookingDetails from './admin/pages/BookingDetails';
import Customers from './admin/pages/Customers';
import CustomerDetails from './admin/pages/CustomerDetails';
import Drivers from './admin/pages/Drivers';
import Vehicles from './admin/pages/Vehicles';
import Fleet from './admin/pages/Fleet';
import PaymentList from './admin/pages/PaymentList';
import Services from './admin/pages/Services';
import GalleryAdmin from './admin/pages/GalleryAdmin';
import TestimonialsAdmin from './admin/pages/TestimonialsAdmin';
import Reports from './admin/pages/Reports';
import Offices from './admin/pages/Offices';
import Settings from './admin/pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/payment-success" element={<PaymentReturn />} />
      <Route path="/payment-failed" element={<PaymentReturn />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="bookings" element={<BookingList />} />
        <Route path="bookings/:id" element={<BookingDetails />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:id" element={<CustomerDetails />} />
        <Route path="drivers" element={<Drivers />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="fleet" element={<Fleet />} />
        <Route path="payments" element={<PaymentList />} />
        <Route path="services" element={<Services />} />
        <Route path="gallery" element={<GalleryAdmin />} />
        <Route path="testimonials" element={<TestimonialsAdmin />} />
        <Route path="reports" element={<Reports />} />
        <Route path="offices" element={<Offices />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
