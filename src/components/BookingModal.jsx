import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { cabCategories } from '../data/mockData';

const roomTypes = [
  { _id: 'deluxe', name: 'Deluxe Room', price: '₹2,499/Night' },
  { _id: 'premium', name: 'Premium Room', price: '₹3,499/Night' },
  { _id: 'executive', name: 'Executive Room', price: '₹4,999/Night' },
  { _id: 'family', name: 'Family Suite', price: '₹6,999/Night' },
];

export default function BookingModal({ isOpen, onClose, defaultRoom = '' }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    roomType: '', checkIn: '', checkOut: '', guests: 1,
    guestName: '', guestPhone: '', guestEmail: '', specialRequest: '',
  });

  const today = new Date().toISOString().split('T')[0];

  const resetForm = () => {
    setStep(1);
    setForm({ roomType: defaultRoom || '', checkIn: '', checkOut: '', guests: 1, guestName: '', guestPhone: '', guestEmail: '', specialRequest: '' });
  };

  const selectedRoom = roomTypes.find(r => r._id === form.roomType);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setStep(2);
    toast.success("Reservation request submitted! We'll confirm shortly.");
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
                    <h3 className="font-heading text-2xl text-olive dark:text-cream">Book Your Stay</h3>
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
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Check-in Date</label>
                        <input
                          type="date"
                          value={form.checkIn}
                          onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                          required
                          min={today}
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Check-out Date</label>
                        <input
                          type="date"
                          value={form.checkOut}
                          onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                          required
                          min={form.checkIn || today}
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Room Type</label>
                        <select
                          value={form.roomType}
                          onChange={(e) => setForm({ ...form, roomType: e.target.value })}
                          required
                          className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        >
                          <option value="">Select a room</option>
                          {roomTypes.map((room) => (
                            <option key={room._id} value={room._id}>{room.name} — {room.price}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Guests</label>
                        <input
                          type="number"
                          min="1"
                          max="6"
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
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

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Special Request</label>
                      <textarea
                        value={form.specialRequest}
                        onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                        placeholder="Any special requirements..."
                        rows={3}
                        className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                      />
                    </div>

                    {selectedRoom && (
                      <div className="bg-sand/30 dark:bg-gray-800 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-300">Room: <strong>{selectedRoom.name}</strong></p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Rate: <strong>{selectedRoom.price}</strong></p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !form.roomType || !form.checkIn || !form.checkOut || !form.guestName || !form.guestEmail || !form.guestPhone}
                      className="w-full bg-gold text-white py-3 rounded-lg font-semibold hover:bg-gold-dark transition-colors disabled:opacity-50"
                    >
                      {submitting ? 'Processing...' : 'Check Availability'}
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
                    <h3 className="font-heading text-2xl text-olive dark:text-cream">Reservation Requested!</h3>
                    <div className="bg-sand/30 dark:bg-gray-800 p-4 rounded-lg text-left space-y-1 text-sm">
                      <p><strong>Room:</strong> {selectedRoom?.name || 'N/A'}</p>
                      <p><strong>Check-in:</strong> {form.checkIn}</p>
                      <p><strong>Check-out:</strong> {form.checkOut}</p>
                      <p><strong>Guests:</strong> {form.guests}</p>
                      <p><strong>Name:</strong> {form.guestName}</p>
                      <p><strong>Email:</strong> {form.guestEmail}</p>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">We'll contact you shortly to confirm your reservation.</p>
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
