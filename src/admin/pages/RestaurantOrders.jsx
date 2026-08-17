import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiEye, HiSearch, HiFilter } from 'react-icons/hi';
import { restaurantOrders as initialOrders, menuItems, restaurantTables } from '../../data/mockData';

const statuses = ['pending', 'preparing', 'served', 'completed', 'cancelled'];
const orderTypes = ['dine-in', 'room-service', 'takeaway'];
const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  preparing: 'bg-blue-100 text-blue-700',
  served: 'bg-orange-100 text-orange-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};
const paymentColors = {
  paid: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  refunded: 'bg-purple-100 text-purple-700',
};

function ViewOrderModal({ order, onClose }) {
  if (!order) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-heading text-xl text-olive">Order #{order._id}</h2>
            <p className="text-xs text-gray-400 mt-1">{order.orderType} · {order.createdAt}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-[10px] text-gray-400 uppercase">Table</p>
            <p className="text-sm font-bold text-gray-800">{order.tableNumber || order.roomNumber || 'N/A'}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-[10px] text-gray-400 uppercase">Guest</p>
            <p className="text-sm font-bold text-gray-800">{order.guestName || 'Walk-in'}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-2">Items</p>
          <div className="space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between items-center bg-gray-50 rounded-xl px-4 py-2.5">
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.name}</p>
                  <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-gray-700">₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-1.5">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Subtotal</span>
            <span>₹{order.subtotal?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Tax</span>
            <span>₹{order.tax?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-gray-800 pt-1.5 border-t border-gray-100">
            <span>Total</span>
            <span>₹{order.total?.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-3 justify-end mt-6">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function RestaurantOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState({ status: '', orderType: '' });
  const [search, setSearch] = useState('');
  const [viewOrder, setViewOrder] = useState(null);

  const filtered = orders.filter(o => {
    if (filter.status && o.status !== filter.status) return false;
    if (filter.orderType && o.orderType !== filter.orderType) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!o.guestName?.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const today = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter(o => o.createdAt === today);
  const totalToday = todayOrders.length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const preparingCount = orders.filter(o => o.status === 'preparing').length;
  const completedCount = orders.filter(o => o.status === 'completed').length;
  const revenueToday = todayOrders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.total, 0);

  const advanceStatus = (id) => {
    const order = orders.find(o => o._id === id);
    if (!order) return;
    const flow = { pending: 'preparing', preparing: 'served', served: 'completed' };
    const next = flow[order.status];
    if (!next) return;
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status: next } : o));
    toast.success(`Order moved to ${next}`);
  };

  const cancelOrder = (id) => {
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status: 'cancelled' } : o));
    toast.success('Order cancelled');
  };

  const kpis = [
    { label: "Today's Orders", value: totalToday, icon: <HiFilter />, color: 'from-blue-500 to-cyan-500', desc: 'Orders placed today' },
    { label: 'Pending', value: pendingCount, icon: <HiEye />, color: 'from-orange-500 to-amber-500', desc: 'Awaiting preparation' },
    { label: 'Preparing', value: preparingCount, icon: <HiPlus />, color: 'from-blue-500 to-indigo-500', desc: 'Currently being made' },
    { label: 'Completed', value: completedCount, icon: <HiFilter />, color: 'from-green-500 to-emerald-500', desc: 'Orders completed' },
    { label: 'Revenue Today', value: `₹${revenueToday.toLocaleString()}`, icon: <HiEye />, color: 'from-gold to-amber-500', desc: 'Paid orders today' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Restaurant Orders</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} order(s)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{kpi.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{kpi.value}</p>
                <p className="text-[10px] text-gray-400 mt-1">{kpi.desc}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center text-white text-xl shadow-lg`}>{kpi.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <HiFilter className="text-gray-400" />
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guest name..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={filter.orderType} onChange={(e) => setFilter({ ...filter, orderType: e.target.value })} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Types</option>
          {orderTypes.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Order #</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Table</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Guest</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Items</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Total</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Order Type</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Payment</th>
              <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="p-4">
                  <p className="font-medium text-gray-800">{o._id}</p>
                  <p className="text-[10px] text-gray-400">{o.createdAt}</p>
                </td>
                <td className="p-4">
                  <span className="text-xs font-medium text-olive">{o.tableNumber || o.roomNumber || '-'}</span>
                </td>
                <td className="p-4 text-xs text-gray-500">{o.guestName || <span className="text-gray-300">Walk-in</span>}</td>
                <td className="p-4">
                  <span className="text-xs bg-olive/5 text-olive px-2 py-0.5 rounded-full font-medium">{o.items.length} item{o.items.length !== 1 ? 's' : ''}</span>
                </td>
                <td className="p-4 font-semibold text-gray-700">₹{o.total?.toFixed(2)}</td>
                <td className="p-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">{o.orderType}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[o.status]}`}>{o.status}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${paymentColors[o.paymentStatus] || 'bg-gray-100 text-gray-600'}`}>{o.paymentStatus}</span>
                </td>
                <td className="p-4">
                  <div className="flex gap-1.5 items-center">
                    <button onClick={() => setViewOrder(o)} className="text-gold hover:text-gold-dark p-1" title="View details">
                      <HiEye size={16} />
                    </button>
                    {['pending', 'preparing', 'served'].includes(o.status) && (
                      <button onClick={() => advanceStatus(o._id)} className="text-xs bg-blue-500 text-white px-2 py-1 rounded-lg hover:bg-blue-600 font-medium capitalize">
                        {o.status === 'pending' ? 'Start' : o.status === 'preparing' ? 'Serve' : 'Complete'}
                      </button>
                    )}
                    {o.status !== 'completed' && o.status !== 'cancelled' && (
                      <button onClick={() => cancelOrder(o._id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 font-medium">Cancel</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="text-center py-12 text-gray-400 text-sm">No orders found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {viewOrder && <ViewOrderModal order={viewOrder} onClose={() => setViewOrder(null)} />}
      </AnimatePresence>
    </div>
  );
}
