import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { cabCategories } from '../data/mockData';

export default function BookingModal({ isOpen, onClose, defaultCab = '' }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    cabType: '', pickup: '', drop: '', date: '', time: '',
    passengers: 1, guestName: '', guestPhone: '', guestEmail: '',
  });

  const today = new Date().toISOString().split('T')[0];

  const resetForm = () => {
    setStep(1);
    setForm({ cabType: defaultCab || '', pickup: '', drop: '', date: '', time: '', passengers: 1, guestName: '', guestPhone: '', guestEmail: '' });
  };

  const handleOpen = () => {
    resetForm();
  };

  const selectedCab = cabCategories.find(c => c._id === form.cabType);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setStep(2);
    toast.success("Booking confirmed! We'll contact you shortly.");
    setSubmitting(false);
  };

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-black/20" onClick={() => { onClose(); resetForm(); }} />}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => { onClose(); resetForm(); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-heading text-2xl text-olive dark:text-cream">Book Your Cab</h3>
                    <div className="flex gap-1 mt-2">
                      {[1, 2].map((s) => (
                        <div key={s} className={`h-1.5 w-8 rounded-full ${s <= step ? 'bg-gold' : 'bg-gray-200 dark:bg-gray-700'}`} />
                      ))}
                    </div>
                  </div>
                  <button onClick={() => { onClose(); resetForm(); }} className="text-gray-400 hover:text-gray-600 hover:rotate-90 transition-transform text-2xl">✕</button>
                </div>

                {step === 1 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pickup Location</label>
                        <input
                          type="text"
                          value={form.pickup}
                          onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                          placeholder="e.g. Siwan Station"
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Drop Location</label>
                        <input
                          type="text"
                          value={form.drop}
                          onChange={(e) => setForm({ ...form, drop: e.target.value })}
                          placeholder="e.g. Patna Airport"
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
                        <input
                          type="date"
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          required
                          min={today}
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Time</label>
                        <input
                          type="time"
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cab Type</label>
                        <select
                          value={form.cabType}
                          onChange={(e) => setForm({ ...form, cabType: e.target.value })}
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        >
                          <option value="">Select a cab</option>
                          {cabCategories.map((cat) => (
                            <option key={cat._id} value={cat._id}>{cat.name} — ₹{cat.baseFare}/trip ({cat.maxPassengers} seats)</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Passengers</label>
                        <input
                          type="number"
                          min="1"
                          max={selectedCab?.maxPassengers || 12}
                          value={form.passengers}
                          onChange={(e) => setForm({ ...form, passengers: Number(e.target.value) })}
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={form.guestName}
                          onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                        <input
                          type="tel"
                          value={form.guestPhone}
                          onChange={(e) => setForm({ ...form, guestPhone: e.target.value })}
                          placeholder="+91 9876543210"
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                      <input
                        type="email"
                        value={form.guestEmail}
                        onChange={(e) => setForm({ ...form, guestEmail: e.target.value })}
                        required
                        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      />
                    </div>

                    {selectedCab && (
                      <div className="bg-sand/30 dark:bg-gray-800 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-300">Cab: <strong>{selectedCab.name}</strong></p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Capacity: <strong>{selectedCab.maxPassengers} passengers</strong></p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Rate: <strong>₹{selectedCab.baseFare}</strong> base fare</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !form.cabType || !form.pickup || !form.drop || !form.date || !form.time || !form.guestName || !form.guestEmail || !form.guestPhone}
                      className="w-full bg-gold text-white py-3 rounded-lg font-semibold hover:bg-gold-dark transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Processing...' : 'Confirm Booking'}
                    </button>
                  </form>
                )}

                {step === 2 && (
                  <div className="text-center py-8 space-y-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 10 }}
                      className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto"
                    >
                      <span className="text-4xl text-green-600">✓</span>
                    </motion.div>
                    <h3 className="font-heading text-2xl text-olive dark:text-cream">Booking Confirmed!</h3>
                    <div className="bg-sand/30 dark:bg-gray-800 p-4 rounded-lg text-left space-y-1 text-sm">
                      <p><strong>Cab:</strong> {selectedCab?.name || 'N/A'}</p>
                      <p><strong>Pickup:</strong> {form.pickup}</p>
                      <p><strong>Drop:</strong> {form.drop}</p>
                      <p><strong>Date:</strong> {form.date}</p>
                      <p><strong>Time:</strong> {form.time}</p>
                      <p><strong>Passengers:</strong> {form.passengers}</p>
                      <p><strong>Name:</strong> {form.guestName}</p>
                      <p><strong>Email:</strong> {form.guestEmail}</p>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">We'll contact you shortly to confirm your ride details.</p>
                    <button
                      onClick={() => { onClose(); resetForm(); }}
                      className="bg-gold text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-gold-dark transition-colors"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
