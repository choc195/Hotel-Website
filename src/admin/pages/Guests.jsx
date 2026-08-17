import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch, HiEye } from 'react-icons/hi';
import { guests as initialGuests } from '../../data/mockData';

export default function Guests() {
  const [guestsList, setGuestsList] = useState(initialGuests);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', idType: '', idNumber: '', nationality: '' });

  const openNew = () => {
    setEditing(null);
    setForm({ name: '', phone: '', email: '', address: '', idType: '', idNumber: '', nationality: '' });
    setShowModal(true);
  };

  const openEdit = (g) => {
    setEditing(g);
    setForm({ name: g.name, phone: g.phone, email: g.email || '', address: g.address || '', idType: g.idType || '', idNumber: g.idNumber || '', nationality: g.nationality || '' });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.phone) { toast.error('Name and phone required'); return; }
    if (editing) {
      setGuestsList(prev => prev.map(g => g._id === editing._id ? { ...g, ...form } : g));
      toast.success('Guest updated');
    } else {
      const newGuest = { _id: 'g' + Date.now(), ...form, totalStays: 0, totalSpent: 0, lastStay: null, joinDate: new Date().toISOString().split('T')[0], loyaltyPoints: 0 };
      setGuestsList(prev => [newGuest, ...prev]);
      toast.success('Guest created');
    }
    setShowModal(false);
  };

  const filtered = guestsList.filter(g =>
    g.name?.toLowerCase().includes(search.toLowerCase()) ||
    g.phone?.includes(search) ||
    g.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Guests</h1>
          <p className="text-sm text-gray-400 mt-1">{guestsList.length} guest(s)</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-1.5 bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-all shadow-lg shadow-olive/10">
          <HiPlus /> New Guest
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, email..." className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-gold outline-none bg-white shadow-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Name</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Phone</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Email</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Total Stays</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Total Spent</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Last Stay</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Loyalty Points</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(g => (
                <tr key={g._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">{g.name}</td>
                  <td className="px-4 py-3 text-gray-600">{g.phone}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{g.email || '—'}</td>
                  <td className="px-4 py-3 text-gray-600 font-medium">{g.totalStays}</td>
                  <td className="px-4 py-3 text-gray-600 font-medium">₹{g.totalSpent?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{g.lastStay || '—'}</td>
                  <td className="px-4 py-3 text-gray-600 font-medium">{g.loyaltyPoints}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/admin/guests/${g._id}`} className="text-gold hover:text-gold-dark p-1" title="View details"><HiEye size={16} /></Link>
                      <button onClick={() => openEdit(g)} className="text-xs text-gold hover:text-gold-dark font-medium">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="text-center py-12 text-gray-400 text-sm">No guests found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">{editing ? 'Edit' : 'New'} Guest</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Phone *</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Address</label>
                  <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">ID Type</label>
                  <select value={form.idType} onChange={(e) => setForm({ ...form, idType: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="">Select</option>
                    <option value="aadhaar">Aadhaar</option>
                    <option value="passport">Passport</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">ID Number</label>
                  <input value={form.idNumber} onChange={(e) => setForm({ ...form, idNumber: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Nationality</label>
                  <input value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleSave} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">{editing ? 'Update' : 'Create'}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
