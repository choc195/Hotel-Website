import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch } from 'react-icons/hi';
import { fleetVehicles as initialVehicles, drivers, cabCategories } from '../../data/mockData';

const statusColors = {
  available: 'bg-green-100 text-green-700',
  'on-trip': 'bg-blue-100 text-blue-700',
  maintenance: 'bg-yellow-100 text-yellow-700',
};

export default function Vehicles() {
  const [vehiclesList, setVehiclesList] = useState(initialVehicles);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const emptyForm = { vehicleNo: '', model: '', category: '', color: '', year: new Date().getFullYear(), status: 'available', driver: '' };
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (v) => { setEditing(v); setForm({ vehicleNo: v.vehicleNo, model: v.model, category: v.category, color: v.color, year: v.year, status: v.status, driver: v.driver || '' }); setShowModal(true); };

  const handleSave = () => {
    if (!form.vehicleNo || !form.model) { toast.error('Vehicle number and model required'); return; }
    const cat = cabCategories.find(c => c._id === form.category);
    const drv = drivers.find(d => d._id === form.driver);
    if (editing) {
      setVehiclesList(prev => prev.map(v => v._id === editing._id ? { ...v, ...form, categoryName: cat?.name || v.categoryName, driverName: drv?.name || null } : v));
      toast.success('Vehicle updated');
    } else {
      setVehiclesList(prev => [{ _id: 'v' + Date.now(), ...form, categoryName: cat?.name || '', driverName: drv?.name || null, image: '' }, ...prev]);
      toast.success('Vehicle added');
    }
    setShowModal(false);
  };

  const filtered = vehiclesList.filter(v =>
    v.vehicleNo?.toLowerCase().includes(search.toLowerCase()) || v.model?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Vehicles</h1>
          <p className="text-sm text-gray-400 mt-1">{vehiclesList.length} vehicle(s)</p>
        </div>
        <button onClick={openNew} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Vehicle
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by vehicle no or model..." className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-gold outline-none bg-white shadow-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Vehicle No</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Model</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Category</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Color</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Driver</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(v => (
                <tr key={v._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-gray-800">{v.vehicleNo}</td>
                  <td className="px-4 py-3 text-gray-700">{v.model}</td>
                  <td className="px-4 py-3 text-olive font-medium text-xs">{v.categoryName}</td>
                  <td className="px-4 py-3 text-gray-600">{v.color}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{v.driverName || <span className="text-gray-300">Unassigned</span>}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColors[v.status]}`}>{v.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(v)} className="text-xs text-gold hover:text-gold-dark font-medium">Edit</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="text-center py-12 text-gray-400 text-sm">No vehicles found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">{editing ? 'Edit' : 'Add'} Vehicle</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Vehicle No *</label>
                  <input value={form.vehicleNo} onChange={(e) => setForm({ ...form, vehicleNo: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Model *</label>
                  <input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="">Select</option>
                    {cabCategories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
                  <input value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Year</label>
                  <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) || 2024 })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="available">Available</option>
                    <option value="on-trip">On Trip</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Driver</label>
                  <select value={form.driver} onChange={(e) => setForm({ ...form, driver: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="">No Driver</option>
                    {drivers.map(d => <option key={d._id} value={d._id}>{d.name} - {d.phone}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleSave} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">{editing ? 'Update' : 'Add Vehicle'}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
