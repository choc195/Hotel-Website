import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiTrash, HiStar } from 'react-icons/hi';
import { testimonials as initialTestimonials } from '../../data/mockData';

export default function TestimonialsAdmin() {
  const [testimonialsList, setTestimonialsList] = useState(initialTestimonials);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', rating: 5, text: '', location: '' });

  const handleAdd = () => {
    if (!form.name || !form.text) { toast.error('Name and text required'); return; }
    setTestimonialsList(prev => [{ _id: 't' + Date.now(), ...form, avatar: null, date: new Date().toISOString().split('T')[0] }, ...prev]);
    toast.success('Testimonial added');
    setShowModal(false);
    setForm({ name: '', rating: 5, text: '', location: '' });
  };

  const handleDelete = (id) => {
    setTestimonialsList(prev => prev.filter(t => t._id !== id));
    toast.success('Testimonial removed');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Testimonials</h1>
          <p className="text-sm text-gray-400 mt-1">{testimonialsList.length} testimonial(s)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Testimonial
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Name</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Rating</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Text</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Location</th>
                <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Date</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {testimonialsList.map(t => (
                <tr key={t._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {t.avatar ? (
                        <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-olive/10 flex items-center justify-center text-olive font-bold text-xs">{t.name.charAt(0)}</div>
                      )}
                      <span className="font-medium text-gray-800">{t.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <HiStar key={i} size={14} className={i < t.rating ? 'text-yellow-400' : 'text-gray-200'} />
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs max-w-xs truncate">{t.text}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{t.location || '—'}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{t.date}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDelete(t._id)} className="text-red-400 hover:text-red-600 p-1 transition-colors"><HiTrash size={14} /></button>
                  </td>
                </tr>
              ))}
              {testimonialsList.length === 0 && <tr><td colSpan={6} className="text-center py-12 text-gray-400 text-sm">No testimonials yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">Add Testimonial</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Rating</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(r => (
                      <button key={r} type="button" onClick={() => setForm({ ...form, rating: r })} className="p-0.5">
                        <HiStar size={24} className={r <= form.rating ? 'text-yellow-400' : 'text-gray-200'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Review Text *</label>
                  <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} rows={4} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Location</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleAdd} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">Add Testimonial</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
