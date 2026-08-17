import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiEye, HiSearch, HiFilter } from 'react-icons/hi';
import { invoices as initialInvoices } from '../../data/mockData';

const statusColors = {
  draft: 'bg-gray-100 text-gray-600',
  sent: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
  overdue: 'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-500',
};

function InvoiceDetailModal({ invoice, onClose }) {
  if (!invoice) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-heading text-lg font-bold text-olive">Invoice {invoice.invoiceNumber}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={20} /></button>
          </div>
          <div className="space-y-3 text-sm">
            <div className="bg-sand/20 rounded-xl p-4 space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Guest</span><span className="font-semibold">{invoice.guestName || '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[invoice.status] || ''}`}>{invoice.status}</span>
              </div>
              <div className="flex justify-between"><span className="text-gray-500">Issued</span><span>{invoice.issuedDate || '—'}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Due</span><span>{invoice.dueDate || '—'}</span></div>
              {invoice.paidDate && <div className="flex justify-between"><span className="text-gray-500">Paid</span><span>{invoice.paidDate}</span></div>}
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Line Items</p>
              {invoice.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0">
                  <span className="text-gray-700">{item.description}</span>
                  <span className="font-semibold text-gray-800">₹{item.amount?.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="bg-sand/20 rounded-xl p-4 space-y-1.5">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>₹{invoice.subtotal?.toLocaleString()}</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Tax (5%)</span><span>₹{invoice.tax?.toLocaleString()}</span></div>
              <div className="flex justify-between font-bold text-lg pt-1.5 border-t border-gray-200"><span className="text-gray-800">Total</span><span className="text-gold">₹{invoice.total?.toLocaleString()}</span></div>
            </div>
          </div>
          <button onClick={onClose} className="w-full mt-4 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-colors">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function Invoices() {
  const [invoicesList] = useState(initialInvoices);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filtered = invoicesList.filter((inv) => {
    if (statusFilter && inv.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(inv.invoiceNumber || '').toLowerCase().includes(q) && !(inv.guestName || '').toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const totalPaid = invoicesList.filter(i => i.status === 'paid').reduce((s, i) => s + (i.total || 0), 0);
  const pendingCount = invoicesList.filter(i => i.status === 'pending' || i.status === 'sent').length;
  const overdueCount = invoicesList.filter(i => i.status === 'overdue').length;
  const totalRevenue = invoicesList.filter(i => i.status === 'paid' || i.status === 'sent').reduce((s, i) => s + (i.total || 0), 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">Invoices</h1>
        <p className="text-sm text-gray-400 mt-1">{invoicesList.length} invoice(s)</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Total Invoices</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{invoicesList.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Paid</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{invoicesList.filter(i => i.status === 'paid').length}</p>
          <p className="text-[10px] text-gray-400">₹{totalPaid.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Pending</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-red-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Overdue</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{overdueCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-olive/20">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Total Revenue</p>
          <p className="text-2xl font-bold text-olive mt-1">₹{totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <HiFilter className="text-gray-400" size={16} />
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search invoice # or guest..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 text-sm">No invoices found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Invoice #</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Guest</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Amount</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Issued</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Due Date</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Paid Date</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-mono text-xs font-medium text-gray-700">{inv.invoiceNumber}</td>
                  <td className="p-4">
                    <p className="text-sm font-medium text-gray-800">{inv.guestName}</p>
                  </td>
                  <td className="p-4 font-semibold text-gold">₹{inv.total?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[inv.status] || ''}`}>{inv.status}</span>
                  </td>
                  <td className="p-4 text-xs text-gray-400">{inv.issuedDate || '—'}</td>
                  <td className="p-4 text-xs text-gray-400">{inv.dueDate || '—'}</td>
                  <td className="p-4 text-xs text-gray-400">{inv.paidDate || '—'}</td>
                  <td className="p-4">
                    <button onClick={() => setSelectedInvoice(inv)} className="text-gold hover:text-gold-dark p-1"><HiEye size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {selectedInvoice && <InvoiceDetailModal invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />}
      </AnimatePresence>
    </div>
  );
}
