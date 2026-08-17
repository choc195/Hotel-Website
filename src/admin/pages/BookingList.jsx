import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiFilter, HiX, HiEye, HiPlus, HiSearch } from 'react-icons/hi';
import { bookings as initialBookings, drivers, cabCategories } from '../../data/mockData';

const statuses = ['pending', 'confirmed', 'completed', 'cancelled'];
const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

function AddBookingModal({ onClose, onSaved }) {
  const [form, setForm] = useState({
    customerName: '', customerPhone: '', pickup: '', drop: '', date: '', time: '09:00',
    cabType: 'Sedan', passengers: 1, tripType: 'one-way', distance: '', estimatedFare: 0,
  });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!form.customerName || !form.customerPhone || !form.pickup || !form.drop || !form.date) {
      toast.error('Please fill all required fields');
      return;
    }
    setSaving(true);
    const cat = cabCategories.find(c => c.name === form.cabType);
    const fare = form.estimatedFare || (cat ? cat.baseFare + (parseInt(form.distance) || 0) * cat.perKm : 1000);
    const newBooking = {
      _id: 'b' + Date.now(),
      ...form,
      vehicleNo: null,
      driver: null,
      driverName: null,
      estimatedFare: fare,
      finalFare: fare,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: null,
      source: 'admin',
      createdAt: new Date().toISOString().split('T')[0],
    };
    onSaved(newBooking);
    toast.success('Booking created');
    onClose();
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-heading text-xl text-olive">New Booking</h2>
            <p className="text-xs text-gray-400 mt-1">Create a new cab booking</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name *</label>
            <input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <input value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pickup *</label>
            <input value={form.pickup} onChange={(e) => setForm({ ...form, pickup: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Drop *</label>
            <input value={form.drop} onChange={(e) => setForm({ ...form, drop: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cab Type</label>
            <select value={form.cabType} onChange={(e) => setForm({ ...form, cabType: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {cabCategories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Distance (km)</label>
            <input type="number" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
            <input type="number" min="1" value={form.passengers} onChange={(e) => setForm({ ...form, passengers: parseInt(e.target.value) || 1 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Fare (₹)</label>
            <input type="number" value={form.estimatedFare} onChange={(e) => setForm({ ...form, estimatedFare: parseInt(e.target.value) || 0 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark disabled:opacity-50 text-sm">
            {saving ? 'Creating...' : 'Create Booking'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function BookingList() {
  const [bookingsList, setBookingsList] = useState(initialBookings);
  const [filter, setFilter] = useState({ status: '' });
  const [search, setSearch] = useState('');
  const [showAddBooking, setShowAddBooking] = useState(false);

  const filtered = bookingsList.filter(b => {
    if (filter.status && b.status !== filter.status) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!b.customerName?.toLowerCase().includes(q) && !b.customerPhone?.includes(q) && !b.pickup?.toLowerCase().includes(q) && !b.drop?.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const updateStatus = (id, status) => {
    setBookingsList(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    toast.success(`Booking ${status}`);
  };

  const handleAddBooking = (newBooking) => {
    setBookingsList(prev => [newBooking, ...prev]);
  };

  const exportCSV = () => {
    const headers = ['Customer', 'Phone', 'Pickup', 'Drop', 'Date', 'Time', 'Cab Type', 'Driver', 'Fare', 'Status', 'Payment'];
    const rows = filtered.map(b => [
      b.customerName, b.customerPhone, b.pickup, b.drop, b.date, b.time,
      b.cabType, b.driverName || '', b.estimatedFare, b.status, b.paymentStatus,
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported');
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Booking Management</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} booking(s)</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowAddBooking(true)} className="bg-gold text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold-dark transition-colors flex items-center gap-2 shadow-lg shadow-gold/10">
            <HiPlus /> New Booking
          </button>
          <button onClick={exportCSV} disabled={!filtered.length} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark disabled:opacity-50 transition-colors shadow-lg shadow-olive/10">
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <HiFilter className="text-gray-400" />
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customer, phone, route..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <span className="text-xs text-gray-400">{bookingsList.filter(b => b.status === 'pending').length} pending</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Customer</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Route</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Date</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Cab</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Driver</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Fare</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Payment</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="p-4">
                  <p className="font-medium text-gray-800">{b.customerName}</p>
                  <p className="text-xs text-gray-400">{b.customerPhone}</p>
                </td>
                <td className="p-4">
                  <p className="text-xs font-medium text-gray-700">{b.pickup}</p>
                  <p className="text-xs text-gray-400">→ {b.drop}</p>
                  <p className="text-[10px] text-gray-300">{b.distance}</p>
                </td>
                <td className="p-4 text-xs">
                  <p className="text-gray-700">{b.date}</p>
                  <p className="text-gray-400">{b.time}</p>
                </td>
                <td className="p-4"><span className="text-xs font-medium text-olive">{b.cabType}</span></td>
                <td className="p-4 text-xs text-gray-500">{b.driverName || <span className="text-gray-300">Unassigned</span>}</td>
                <td className="p-4 font-semibold text-gray-700">₹{b.estimatedFare?.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[b.status]}`}>{b.status}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${b.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : b.paymentStatus === 'refunded' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {b.paymentStatus}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-1 items-center">
                    <Link to={`/admin/bookings/${b._id}`} className="text-gold hover:text-gold-dark p-1" title="View details">
                      <HiEye size={16} />
                    </Link>
                    {b.status === 'pending' && <button onClick={() => updateStatus(b._id, 'confirmed')} className="text-xs bg-blue-500 text-white px-2 py-1 rounded-lg hover:bg-blue-600 font-medium">Confirm</button>}
                    {b.status === 'confirmed' && <button onClick={() => updateStatus(b._id, 'completed')} className="text-xs bg-green-500 text-white px-2 py-1 rounded-lg hover:bg-green-600 font-medium">Complete</button>}
                    {b.status !== 'completed' && b.status !== 'cancelled' && <button onClick={() => updateStatus(b._id, 'cancelled')} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 font-medium">Cancel</button>}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="text-center py-12 text-gray-400 text-sm">No bookings found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {showAddBooking && <AddBookingModal onClose={() => setShowAddBooking(false)} onSaved={handleAddBooking} />}
      </AnimatePresence>
    </div>
  );
}
