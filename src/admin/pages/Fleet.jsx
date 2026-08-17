import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiX, HiPencil } from 'react-icons/hi';
import { cabCategories as initialCategories } from '../../data/mockData';

export default function Fleet() {
  const [categories, setCategories] = useState(initialCategories);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', basePrice: 0, perKm: 0, maxPassengers: 4, luggageCapacity: '', description: '', amenities: '', baseFare: 0 });

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, basePrice: cat.basePrice, perKm: cat.perKm, maxPassengers: cat.maxPassengers, luggageCapacity: cat.luggageCapacity, description: cat.description, amenities: cat.amenities?.join(', ') || '', baseFare: cat.baseFare || 0 });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name) { toast.error('Category name required'); return; }
    setCategories(prev => prev.map(c => c._id === editing._id ? { ...c, ...form, amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean), basePrice: parseFloat(form.basePrice), perKm: parseFloat(form.perKm), maxPassengers: parseInt(form.maxPassengers), baseFare: parseFloat(form.baseFare) } : c));
    toast.success('Category updated');
    setShowModal(false);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">Fleet Categories</h1>
        <p className="text-sm text-gray-400 mt-1">{categories.length} categories</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {categories.map(cat => (
          <div key={cat._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-heading text-xl font-bold text-white">{cat.name}</h3>
                <p className="text-white/80 text-xs">{cat.description}</p>
              </div>
              <button onClick={() => openEdit(cat)} className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-lg flex items-center justify-center text-gray-600 hover:text-gold transition-colors">
                <HiPencil size={14} />
              </button>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <p className="text-lg font-bold text-gray-800">₹{cat.baseFare}</p>
                  <p className="text-[10px] text-gray-400 uppercase">Base Fare</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <p className="text-lg font-bold text-gold">₹{cat.perKm}</p>
                  <p className="text-[10px] text-gray-400 uppercase">Per KM</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-3">
                  <p className="text-lg font-bold text-gray-800">{cat.maxPassengers}</p>
                  <p className="text-[10px] text-gray-400 uppercase">Passengers</p>
                </div>
              </div>
              <div className="mb-3">
                <p className="text-xs text-gray-400 mb-1">Luggage</p>
                <p className="text-sm text-gray-700">{cat.luggageCapacity}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.amenities?.map((a, i) => (
                    <span key={i} className="text-[10px] bg-olive/5 text-olive px-2 py-0.5 rounded-full font-medium">{a}</span>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cat.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {cat.isActive ? 'Active' : 'Inactive'}
                </span>
                <span className="text-[10px] text-gray-400">{cat.vehicles?.length || 0} vehicles</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">Edit Category - {editing?.name}</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Category Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Base Fare (₹)</label>
                  <input type="number" value={form.baseFare} onChange={(e) => setForm({ ...form, baseFare: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Per KM (₹)</label>
                  <input type="number" value={form.perKm} onChange={(e) => setForm({ ...form, perKm: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Max Passengers</label>
                  <input type="number" value={form.maxPassengers} onChange={(e) => setForm({ ...form, maxPassengers: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Luggage Capacity</label>
                  <input value={form.luggageCapacity} onChange={(e) => setForm({ ...form, luggageCapacity: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Amenities (comma separated)</label>
                  <input value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleSave} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">Save Changes</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
