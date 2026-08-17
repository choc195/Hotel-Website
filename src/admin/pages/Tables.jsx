import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiPencil } from 'react-icons/hi';
import { restaurantTables as initialTables } from '../../data/mockData';

const sections = ['All', 'Indoor', 'Outdoor', 'Private', 'Bar'];
const statuses = ['available', 'occupied', 'reserved', 'cleaning'];
const statusColors = {
  available: 'bg-green-100 text-green-700',
  occupied: 'bg-blue-100 text-blue-700',
  reserved: 'bg-purple-100 text-purple-700',
  cleaning: 'bg-orange-100 text-orange-700',
};
const sectionColors = {
  Indoor: 'bg-blue-50 text-blue-600',
  Outdoor: 'bg-green-50 text-green-600',
  Private: 'bg-purple-50 text-purple-600',
  Bar: 'bg-amber-50 text-amber-600',
};

function AddEditModal({ table, onClose, onSaved }) {
  const [form, setForm] = useState(table || {
    number: '', capacity: 4, section: 'Indoor', status: 'available',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!form.number) {
      toast.error('Table number is required');
      return;
    }
    if (form.capacity < 2 || form.capacity > 12) {
      toast.error('Capacity must be between 2 and 12');
      return;
    }
    setSaving(true);
    onSaved({ ...form, capacity: parseInt(form.capacity) });
    toast.success(table ? 'Table updated' : 'Table added');
    onClose();
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-heading text-xl text-olive">{table ? 'Edit' : 'Add'} Table</h2>
            <p className="text-xs text-gray-400 mt-1">{table ? 'Update table details' : 'Add a new restaurant table'}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Table Number *</label>
            <input value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="e.g. T1" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity *</label>
            <input type="number" min={2} max={12} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
            <select value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {sections.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark disabled:opacity-50 text-sm">
            {saving ? 'Saving...' : table ? 'Update Table' : 'Add Table'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Tables() {
  const [tables, setTables] = useState(initialTables);
  const [activeSection, setActiveSection] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = tables.filter(t => {
    if (activeSection !== 'All' && t.section !== activeSection) return false;
    return true;
  });

  const availableCount = tables.filter(t => t.status === 'available').length;
  const occupiedCount = tables.filter(t => t.status === 'occupied').length;
  const reservedCount = tables.filter(t => t.status === 'reserved').length;
  const cleaningCount = tables.filter(t => t.status === 'cleaning').length;

  const openNew = () => { setEditing(null); setShowModal(true); };
  const openEdit = (t) => { setEditing(t); setShowModal(true); };

  const handleSave = (savedTable) => {
    if (editing) {
      setTables(prev => prev.map(t => t._id === editing._id ? { ...t, ...savedTable } : t));
    } else {
      setTables(prev => [...prev, { _id: 't' + Date.now(), currentOrder: null, guests: 0, ...savedTable }]);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Table Management</h1>
          <p className="text-sm text-gray-400 mt-1">{tables.length} table(s) · {availableCount} available</p>
        </div>
        <button onClick={openNew} className="bg-gold text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold-dark transition-colors flex items-center gap-2 shadow-lg shadow-gold/10">
          <HiPlus /> Add Table
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-lg mx-auto shadow-lg mb-2">{availableCount}</div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Available</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-lg mx-auto shadow-lg mb-2">{occupiedCount}</div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Occupied</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-lg mx-auto shadow-lg mb-2">{reservedCount}</div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Reserved</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white text-lg mx-auto shadow-lg mb-2">{cleaningCount}</div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Cleaning</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {sections.map(sec => (
          <button
            key={sec}
            onClick={() => setActiveSection(sec)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeSection === sec
                ? 'bg-olive text-white shadow-md shadow-olive/10'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map(table => (
          <div key={table._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-bold text-gray-800">{table.number}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[table.status]}`}>{table.status}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sectionColors[table.section] || 'bg-gray-50 text-gray-500'}`}>{table.section}</span>
                </div>
                <button onClick={() => openEdit(table)} className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-gold/5 transition-colors">
                  <HiPencil size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-gray-800">{table.capacity}</p>
                  <p className="text-[10px] text-gray-400 uppercase">Capacity</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-gray-800">{table.guests || 0}</p>
                  <p className="text-[10px] text-gray-400 uppercase">Guests</p>
                </div>
              </div>
              {table.currentOrder && (
                <div className="bg-olive/5 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-olive">Active Order</p>
                    <p className="text-[10px] text-gray-400">{table.currentOrder}</p>
                  </div>
                </div>
              )}
              {!table.currentOrder && (
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-400">No active order</p>
                </div>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 text-sm">No tables found</div>
        )}
      </div>

      <AnimatePresence>
        {showModal && <AddEditModal table={editing} onClose={() => setShowModal(false)} onSaved={handleSave} />}
      </AnimatePresence>
    </div>
  );
}
