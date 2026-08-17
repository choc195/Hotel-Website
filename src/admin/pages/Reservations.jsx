import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiFilter, HiX, HiEye, HiPlus, HiSearch } from 'react-icons/hi';
import { reservations as initialReservations, guests, cabCategories as roomCategories } from '../../data/mockData';

const statuses = ['pending', 'confirmed', 'checked-in', 'checked-out', 'cancelled'];
const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  'checked-in': 'bg-green-100 text-green-700',
  'checked-out': 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
};

function calcNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut) - new Date(checkIn);
  return Math.max(1, Math.ceil(diff / 86400000));
}

function AddReservationModal({ onClose, onSaved }) {
  const [form, setForm] = useState({
    guestName: '', guestPhone: '', email: '', roomCategory: roomCategories[0]?.name || '',
    checkIn: '', checkOut: '', adults: 2, children: 0, specialRequests: '', estimatedTotal: 0,
  });
  const [saving, setSaving] = useState(false);

  const nights = calcNights(form.checkIn, form.checkOut);

  const handleCategoryChange = (name) => {
    const cat = roomCategories.find((c) => c.name === name);
    const total = cat && nights > 0 ? cat.basePrice * nights : 0;
    setForm({ ...form, roomCategory: name, estimatedTotal: total });
  };

  const handleDateChange = (field, value) => {
    const updated = { ...form, [field]: value };
    const cat = roomCategories.find((c) => c.name === updated.roomCategory);
    const n = calcNights(updated.checkIn, updated.checkOut);
    updated.estimatedTotal = cat && n > 0 ? cat.basePrice * n : 0;
    setForm(updated);
  };

  const handleSave = () => {
    if (!form.guestName || !form.guestPhone || !form.checkIn || !form.checkOut) {
      toast.error('Please fill all required fields');
      return;
    }
    setSaving(true);
    const cat = roomCategories.find((c) => c.name === form.roomCategory);
    const newReservation = {
      _id: 'res' + Date.now(),
      guest: null,
      guestName: form.guestName,
      guestPhone: form.guestPhone,
      room: null,
      roomNumber: null,
      roomType: form.roomCategory,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      nights,
      adults: form.adults,
      children: form.children,
      totalAmount: form.estimatedTotal || (cat ? cat.basePrice * nights : 0),
      paidAmount: 0,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: null,
      source: 'admin',
      specialRequests: form.specialRequests,
      createdAt: new Date().toISOString().split('T')[0],
    };
    onSaved(newReservation);
    toast.success('Reservation created');
    onClose();
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-heading text-xl text-olive">New Reservation</h2>
            <p className="text-xs text-gray-400 mt-1">Create a new hotel reservation</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Guest Name *</label>
            <input value={form.guestName} onChange={(e) => setForm({ ...form, guestName: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <input value={form.guestPhone} onChange={(e) => setForm({ ...form, guestPhone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Room Category</label>
            <select value={form.roomCategory} onChange={(e) => handleCategoryChange(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {roomCategories.map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Check-in *</label>
            <input type="date" value={form.checkIn} onChange={(e) => handleDateChange('checkIn', e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Check-out *</label>
            <input type="date" value={form.checkOut} onChange={(e) => handleDateChange('checkOut', e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Adults</label>
            <input type="number" min="1" value={form.adults} onChange={(e) => setForm({ ...form, adults: parseInt(e.target.value) || 1 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Children</label>
            <input type="number" min="0" value={form.children} onChange={(e) => setForm({ ...form, children: parseInt(e.target.value) || 0 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
            <input value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" placeholder="e.g. Extra bed, early check-in, dietary requirements..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Total ({'\u20B9'})</label>
            <input type="number" value={form.estimatedTotal} onChange={(e) => setForm({ ...form, estimatedTotal: parseInt(e.target.value) || 0 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nights</label>
            <input value={nights || '-'} readOnly className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 text-sm text-gray-500" />
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark disabled:opacity-50 text-sm">
            {saving ? 'Creating...' : 'Create Reservation'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Reservations() {
  const [reservationsList, setReservationsList] = useState(initialReservations);
  const [filter, setFilter] = useState({ status: '' });
  const [search, setSearch] = useState('');
  const [showAddReservation, setShowAddReservation] = useState(false);

  const filtered = reservationsList.filter((r) => {
    if (filter.status && r.status !== filter.status) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!r.guestName?.toLowerCase().includes(q) && !r.roomType?.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const updateStatus = (id, status) => {
    setReservationsList((prev) => prev.map((r) => r._id === id ? { ...r, status } : r));
    toast.success(`Reservation ${status}`);
  };

  const handleAddReservation = (newReservation) => {
    setReservationsList((prev) => [newReservation, ...prev]);
  };

  const exportCSV = () => {
    const headers = ['Guest', 'Phone', 'Room Type', 'Room No', 'Check-in', 'Check-out', 'Nights', 'Adults', 'Children', 'Amount', 'Paid', 'Status', 'Payment', 'Source'];
    const rows = filtered.map((r) => [
      r.guestName, r.guestPhone, r.roomType, r.roomNumber || '', r.checkIn, r.checkOut, r.nights,
      r.adults, r.children, r.totalAmount, r.paidAmount, r.status, r.paymentStatus, r.source,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reservations-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported');
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Reservation Management</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} reservation(s)</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowAddReservation(true)} className="bg-gold text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold-dark transition-colors flex items-center gap-2 shadow-lg shadow-gold/10">
            <HiPlus /> New Reservation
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
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guest name, room type..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <span className="text-xs text-gray-400">{reservationsList.filter((r) => r.status === 'pending').length} pending</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Guest</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Room Type</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Check-in</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Check-out</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Nights</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Amount</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Payment</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="p-4">
                  <p className="font-medium text-gray-800">{r.guestName}</p>
                  <p className="text-xs text-gray-400">{r.guestPhone}</p>
                </td>
                <td className="p-4">
                  <span className="text-xs font-medium text-olive">{r.roomType}</span>
                  <p className="text-[10px] text-gray-300">Room {r.roomNumber || 'Unassigned'}</p>
                </td>
                <td className="p-4 text-xs text-gray-700">{r.checkIn}</td>
                <td className="p-4 text-xs text-gray-700">{r.checkOut}</td>
                <td className="p-4 text-xs text-gray-500">{r.nights}</td>
                <td className="p-4 font-semibold text-gray-700">{'\u20B9'}{r.totalAmount?.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[r.status]}`}>{r.status}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : r.paymentStatus === 'refunded' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {r.paymentStatus}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-1 items-center">
                    <Link to={`/admin/reservations/${r._id}`} className="text-gold hover:text-gold-dark p-1" title="View details">
                      <HiEye size={16} />
                    </Link>
                    {r.status === 'pending' && <button onClick={() => updateStatus(r._id, 'confirmed')} className="text-xs bg-blue-500 text-white px-2 py-1 rounded-lg hover:bg-blue-600 font-medium">Confirm</button>}
                    {r.status === 'confirmed' && <button onClick={() => updateStatus(r._id, 'checked-in')} className="text-xs bg-green-500 text-white px-2 py-1 rounded-lg hover:bg-green-600 font-medium">Check In</button>}
                    {r.status === 'checked-in' && <button onClick={() => updateStatus(r._id, 'checked-out')} className="text-xs bg-gray-500 text-white px-2 py-1 rounded-lg hover:bg-gray-600 font-medium">Check Out</button>}
                    {r.status !== 'checked-out' && r.status !== 'cancelled' && <button onClick={() => updateStatus(r._id, 'cancelled')} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 font-medium">Cancel</button>}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="text-center py-12 text-gray-400 text-sm">No reservations found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {showAddReservation && <AddReservationModal onClose={() => setShowAddReservation(false)} onSaved={handleAddReservation} />}
      </AnimatePresence>
    </div>
  );
}
