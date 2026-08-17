import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiTrash } from 'react-icons/hi';
import { galleryAdmin as initialGallery } from '../../data/mockData';

export default function GalleryAdmin() {
  const [gallery, setGallery] = useState(initialGallery);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ url: '', title: '', category: 'Hotel' });

  const handleAdd = () => {
    if (!form.url || !form.title) { toast.error('URL and title required'); return; }
    setGallery(prev => [{ _id: 'ga' + Date.now(), ...form }, ...prev]);
    toast.success('Image added');
    setShowModal(false);
    setForm({ url: '', title: '', category: 'Hotel' });
  };

  const handleDelete = (id) => {
    setGallery(prev => prev.filter(g => g._id !== id));
    toast.success('Image removed');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Gallery</h1>
          <p className="text-sm text-gray-400 mt-1">{gallery.length} image(s)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Image
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {gallery.map(img => (
          <div key={img._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23ddd" width="200" height="200"/><text fill="%23999" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">No Image</text></svg>'; }} />
              <button onClick={() => handleDelete(img._id)} className="absolute top-2 right-2 w-8 h-8 bg-red-500/90 rounded-lg flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600">
                <HiTrash size={14} />
              </button>
            </div>
            <div className="p-3">
              <p className="font-medium text-sm text-gray-800 truncate">{img.title}</p>
              <span className="text-[10px] bg-olive/5 text-olive px-2 py-0.5 rounded-full font-medium mt-1 inline-block">{img.category}</span>
            </div>
          </div>
        ))}
        {gallery.length === 0 && (
          <div className="col-span-full text-center py-16 text-gray-400 text-sm">No images in gallery</div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">Add Image</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Image URL *</label>
                  <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Title *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="Hotel">Hotel</option>
                    <option value="Rooms">Rooms</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Events">Events</option>
                    <option value="Amenities">Amenities</option>
                    <option value="Staff">Staff</option>
                  </select>
                </div>
                {form.url && (
                  <div className="rounded-xl overflow-hidden h-32 bg-gray-100">
                    <img src={form.url} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                )}
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleAdd} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">Add Image</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
