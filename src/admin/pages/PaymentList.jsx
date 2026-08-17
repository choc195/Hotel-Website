import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiFilter, HiX, HiCash, HiCreditCard, HiEye, HiSearch } from 'react-icons/hi';
import { payments as initialPayments } from '../../data/mockData';

const statusColors = {
  completed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  failed: 'bg-red-100 text-red-700',
  refunded: 'bg-purple-100 text-purple-700',
};

const typeColors = {
  room: 'bg-blue-50 text-blue-700',
  restaurant: 'bg-orange-50 text-orange-700',
  spa: 'bg-purple-50 text-purple-700',
  banquet: 'bg-amber-50 text-amber-700',
  laundry: 'bg-teal-50 text-teal-700',
};

function PaymentDetailModal({ payment, onClose }) {
  if (!payment) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-heading text-lg font-bold text-olive">Payment Details</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={20} /></button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="bg-sand/20 rounded-xl p-4 space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Invoice</span><span className="font-semibold font-mono">{payment.invoiceNumber || '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Transaction ID</span><span className="font-semibold font-mono text-xs">{payment.transactionId || '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-semibold text-gold text-lg">₹{payment.amount?.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Type</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[payment.type] || ''}`}>{payment.type || '—'}</span>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Method</span>
                <span className="font-semibold capitalize flex items-center gap-1">
                  {payment.method === 'cash' ? <HiCash className="text-green-500" /> : <HiCreditCard className="text-blue-500" />}
                  {payment.method === 'online' ? 'Online' : 'Cash'}
                </span>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span>
                <span className={`font-semibold ${statusColors[payment.status] || 'text-gray-600'}`}>{payment.status}</span>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Guest</span><span>{payment.guestName || '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Paid At</span><span>{payment.paidAt ? new Date(payment.paidAt).toLocaleDateString('en-IN') : '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Booking</span><span className="font-mono text-xs">{payment.reservation || '—'}</span></div>
            </div>
          </div>
          <button onClick={onClose} className="w-full mt-4 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-colors">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function PaymentList() {
  const [paymentsList] = useState(initialPayments);
  const [filter, setFilter] = useState({ method: '', status: '', type: '' });
  const [search, setSearch] = useState('');
  const [selectedPayment, setSelectedPayment] = useState(null);

  const filtered = paymentsList.filter((p) => {
    if (filter.method && p.method !== filter.method) return false;
    if (filter.status && p.status !== filter.status) return false;
    if (filter.type && p.type !== filter.type) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(p.guestName || '').toLowerCase().includes(q) && !(p.invoiceNumber || '').toLowerCase().includes(q) && !(p.transactionId || '').toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const totalAmount = filtered.reduce((s, p) => s + (p.amount || 0), 0);
  const cashTotal = filtered.filter(p => p.method === 'cash').reduce((s, p) => s + (p.amount || 0), 0);
  const onlineTotal = filtered.filter(p => p.method === 'online').reduce((s, p) => s + (p.amount || 0), 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">Payment Management</h1>
        <p className="text-sm text-gray-400 mt-1">{paymentsList.length} payments · ₹{paymentsList.reduce((s, p) => s + (p.amount || 0), 0).toLocaleString()} total</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Total</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">₹{totalAmount.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400">{filtered.length} transactions</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Cash</p>
          <p className="text-2xl font-bold text-green-600 mt-1">₹{cashTotal.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400">{filtered.filter(p => p.method === 'cash').length} payments</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Online</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">₹{onlineTotal.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400">{filtered.filter(p => p.method === 'online').length} payments</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <HiFilter className="text-gray-400" size={16} />
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guest, invoice, txn..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={filter.type} onChange={(e) => setFilter({ ...filter, type: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Types</option>
          <option value="room">Room</option>
          <option value="restaurant">Restaurant</option>
          <option value="spa">Spa</option>
          <option value="banquet">Banquet</option>
          <option value="laundry">Laundry</option>
        </select>
        <select value={filter.method} onChange={(e) => setFilter({ ...filter, method: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Methods</option>
          <option value="cash">Cash</option>
          <option value="online">Online</option>
        </select>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 text-sm">No payments found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Invoice</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Guest</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Amount</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Type</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Method</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Date</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-mono text-xs font-medium text-gray-700">{p.invoiceNumber || '—'}</td>
                  <td className="p-4">
                    <p className="text-sm font-medium text-gray-800">{p.guestName || '—'}</p>
                  </td>
                  <td className="p-4 font-semibold text-gray-700">₹{p.amount?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[p.type] || ''}`}>{p.type || '—'}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium inline-flex items-center gap-1 ${p.method === 'cash' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                      {p.method === 'cash' ? <HiCash size={12} /> : <HiCreditCard size={12} />}
                      {p.method}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[p.status] || ''}`}>{p.status}</span>
                  </td>
                  <td className="p-4 text-xs text-gray-400">{p.paidAt || p.createdAt}</td>
                  <td className="p-4">
                    <button onClick={() => setSelectedPayment(p)} className="text-gold hover:text-gold-dark p-1"><HiEye size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {selectedPayment && <PaymentDetailModal payment={selectedPayment} onClose={() => setSelectedPayment(null)} />}
      </AnimatePresence>
    </div>
  );
}
