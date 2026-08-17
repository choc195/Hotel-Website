import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PaymentReturn from './pages/PaymentReturn';
import AdminLayout from './admin/components/AdminLayout';
import Login from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import Reservations from './admin/pages/Reservations';
import ReservationDetails from './admin/pages/ReservationDetails';
import Guests from './admin/pages/Guests';
import GuestDetails from './admin/pages/GuestDetails';
import Rooms from './admin/pages/Rooms';
import RoomCategories from './admin/pages/RoomCategories';
import RestaurantOrders from './admin/pages/RestaurantOrders';
import Menu from './admin/pages/Menu';
import Tables from './admin/pages/Tables';
import PaymentList from './admin/pages/PaymentList';
import Invoices from './admin/pages/Invoices';
import Housekeeping from './admin/pages/Housekeeping';
import Staff from './admin/pages/Staff';
import GalleryAdmin from './admin/pages/GalleryAdmin';
import TestimonialsAdmin from './admin/pages/TestimonialsAdmin';
import Reports from './admin/pages/Reports';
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
        <Route path="reservations" element={<Reservations />} />
        <Route path="reservations/:id" element={<ReservationDetails />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="room-categories" element={<RoomCategories />} />
        <Route path="guests" element={<Guests />} />
        <Route path="guests/:id" element={<GuestDetails />} />
        <Route path="restaurant-orders" element={<RestaurantOrders />} />
        <Route path="menu" element={<Menu />} />
        <Route path="tables" element={<Tables />} />
        <Route path="payments" element={<PaymentList />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="housekeeping" element={<Housekeeping />} />
        <Route path="staff" element={<Staff />} />
        <Route path="gallery" element={<GalleryAdmin />} />
        <Route path="testimonials" element={<TestimonialsAdmin />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
