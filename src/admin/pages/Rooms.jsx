import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch } from 'react-icons/hi';
import { hotelRooms as initialRooms, cabCategories as roomCategories } from '../../data/mockData';

const statusColors = {
  available: 'bg-green-100 text-green-700',
  occupied: 'bg-blue-100 text-blue-700',
  maintenance: 'bg-yellow-100 text-yellow-700',
  cleaning: 'bg-orange-100 text-orange-700',
  reserved: 'bg-purple-100 text-purple-700',
};

export default function Rooms() {
  const [roomsList, setRoomsList] = useState(initialRooms);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const emptyForm = { roomNumber: '', category: '', floor: 1, status: 'available', pricePerNight: 0, notes: '' };
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (r) => { setEditing(r); setForm({ roomNumber: r.roomNumber, category: r.category, floor: r.floor, status: r.status, pricePerNight: r.pricePerNight, notes: r.notes || '' }); setShowModal(true); };

  const handleSave = () => {
    if (!form.roomNumber) { toast.error('Room number is required'); return; }
    const cat = roomCategories.find(c => c._id === form.category);
    if (editing) {
      setRoomsList(prev => prev.map(r => r._id === editing._id ? { ...r, ...form, categoryName: cat?.name || r.categoryName } : r));
      toast.success('Room updated');
    } else {
      setRoomsList(prev => [{ _id: 'r' + Date.now(), ...form, categoryName: cat?.name || '', guest: null, guestName: null, checkIn: null, checkOut: null, lastCleaned: null }, ...prev]);
      toast.success('Room added');
    }
    setShowModal(false);
  };

  const filtered = roomsList.filter(r =>
    r.roomNumber?.toLowerCase().includes(search.toLowerCase()) || r.categoryName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Rooms</h1>
          <p className="text-sm text-gray-400 mt-1">{roomsList.length} room(s)</p>
        </div>
        <button onClick={openNew} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Room
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by room no or category..." className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-gold outline-none bg-white shadow-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Room No</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Category</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Floor</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Guest</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Price/Night</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Last Cleaned</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(r => (
                <tr key={r._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-gray-800">{r.roomNumber}</td>
                  <td className="px-4 py-3 text-olive font-medium text-xs">{r.categoryName}</td>
                  <td className="px-4 py-3 text-gray-600">{r.floor}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColors[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{r.guestName || <span className="text-gray-300">—</span>}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-gray-700">₹{r.pricePerNight?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{r.lastCleaned || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(r)} className="text-xs text-gold hover:text-gold-dark font-medium">Edit</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={8} className="text-center py-12 text-gray-400 text-sm">No rooms found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">{editing ? 'Edit' : 'Add'} Room</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Room Number *</label>
                  <input value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="">Select</option>
                    {roomCategories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Floor</label>
                  <select value={form.floor} onChange={(e) => setForm({ ...form, floor: parseInt(e.target.value) })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    {[1,2,3,4,5,6,7,8,9,10].map(f => <option key={f} value={f}>Floor {f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="cleaning">Cleaning</option>
                    <option value="reserved">Reserved</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Price/Night (₹)</label>
                  <input type="number" value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: parseFloat(e.target.value) || 0 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
                  <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleSave} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">{editing ? 'Update' : 'Add Room'}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
