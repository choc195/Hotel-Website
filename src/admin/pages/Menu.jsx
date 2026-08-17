import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch, HiPencil } from 'react-icons/hi';
import { menuItems as initialMenuItems } from '../../data/mockData';

const categories = ['All', 'Starters', 'Main Course', 'Breads', 'Rice', 'Desserts', 'Beverages'];
const spiceLevels = ['none', 'mild', 'medium', 'hot'];
const spiceColors = { none: 'bg-gray-100 text-gray-500', mild: 'bg-green-100 text-green-600', medium: 'bg-yellow-100 text-yellow-600', hot: 'bg-red-100 text-red-600' };

function AddEditModal({ item, onClose, onSaved }) {
  const [form, setForm] = useState(item || {
    name: '', category: 'Main Course', price: 0, isVeg: true, description: '', prepTime: '', spiceLevel: 'medium', isAvailable: true, image: '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!form.name || !form.price) {
      toast.error('Name and price are required');
      return;
    }
    setSaving(true);
    onSaved({ ...form, price: parseFloat(form.price) });
    toast.success(item ? 'Menu item updated' : 'Menu item added');
    onClose();
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-heading text-xl text-olive">{item ? 'Edit' : 'Add'} Menu Item</h2>
            <p className="text-xs text-gray-400 mt-1">{item ? 'Update item details' : 'Create a new menu item'}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name *</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prep Time</label>
            <input value={form.prepTime} onChange={(e) => setForm({ ...form, prepTime: e.target.value })} placeholder="e.g. 20 min" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Spice Level</label>
            <select value={form.spiceLevel} onChange={(e) => setForm({ ...form, spiceLevel: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm bg-white">
              {spiceLevels.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold outline-none text-sm" />
          </div>
          <div className="md:col-span-2 flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} className="w-4 h-4 accent-green-600" />
              <span className="text-sm text-gray-700">Vegetarian</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} className="w-4 h-4 accent-gold" />
              <span className="text-sm text-gray-700">Available</span>
            </label>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark disabled:opacity-50 text-sm">
            {saving ? 'Saving...' : item ? 'Update Item' : 'Add Item'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Menu() {
  const [menu, setMenu] = useState(initialMenuItems);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = menu.filter(item => {
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openNew = () => { setEditing(null); setShowModal(true); };
  const openEdit = (item) => { setEditing(item); setShowModal(true); };

  const handleSave = (savedItem) => {
    if (editing) {
      setMenu(prev => prev.map(m => m._id === editing._id ? { ...m, ...savedItem } : m));
    } else {
      setMenu(prev => [{ _id: 'mi' + Date.now(), ...savedItem }, ...prev]);
    }
  };

  const toggleAvailability = (id) => {
    setMenu(prev => prev.map(m => m._id === id ? { ...m, isAvailable: !m.isAvailable } : m));
    const item = menu.find(m => m._id === id);
    toast.success(`${item?.name} is now ${item?.isAvailable ? 'unavailable' : 'available'}`);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Menu Management</h1>
          <p className="text-sm text-gray-400 mt-1">{menu.length} item(s)</p>
        </div>
        <button onClick={openNew} className="bg-gold text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold-dark transition-colors flex items-center gap-2 shadow-lg shadow-gold/10">
          <HiPlus /> Add Item
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu items..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-olive text-white shadow-md shadow-olive/10'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(item => (
          <div key={item._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-44 overflow-hidden">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full flex items-center justify-center text-4xl ${item.isVeg ? 'bg-green-50 text-green-300' : 'bg-orange-50 text-orange-300'}`}>
                  🍽️
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-heading text-lg font-bold text-white">{item.name}</h3>
              </div>
              <button onClick={() => openEdit(item)} className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-lg flex items-center justify-center text-gray-600 hover:text-gold transition-colors">
                <HiPencil size={14} />
              </button>
              <div className="absolute top-3 left-3">
                <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${item.isVeg ? 'border-green-500 bg-green-500 text-white' : 'border-red-500 bg-red-500 text-white'}`}>
                  {item.isVeg ? 'V' : 'N'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs bg-olive/5 text-olive px-2 py-0.5 rounded-full font-medium">{item.category}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${spiceColors[item.spiceLevel] || 'bg-gray-100 text-gray-500'}`}>
                  {item.spiceLevel}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mb-3 line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-gray-800">₹{item.price}</p>
                <p className="text-[10px] text-gray-400">⏱ {item.prepTime || 'N/A'}</p>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <button onClick={() => toggleAvailability(item._id)} className={`text-xs px-2.5 py-1 rounded-full font-medium ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {item.isAvailable ? 'Available' : 'Unavailable'}
                </button>
                <button onClick={() => openEdit(item)} className="text-xs text-gold hover:text-gold-dark font-medium">Edit</button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 text-sm">No menu items found</div>
        )}
      </div>

      <AnimatePresence>
        {showModal && <AddEditModal item={editing} onClose={() => setShowModal(false)} onSaved={handleSave} />}
      </AnimatePresence>
    </div>
  );
}
