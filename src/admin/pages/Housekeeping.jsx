import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch, HiFilter } from 'react-icons/hi';
import { housekeepingTasks as initialTasks, staffMembers as staff } from '../../data/mockData';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  deferred: 'bg-gray-100 text-gray-600',
};

const priorityColors = {
  low: 'bg-gray-100 text-gray-600',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-orange-100 text-orange-700',
  urgent: 'bg-red-100 text-red-700',
};

const taskTypeLabels = {
  'daily-clean': 'Daily Clean',
  'checkout-clean': 'Checkout Clean',
  'deep-clean': 'Deep Clean',
  'maintenance': 'Maintenance',
  'turnover': 'Turnover',
};

const taskTypeColors = {
  'daily-clean': 'bg-blue-50 text-blue-700',
  'checkout-clean': 'bg-orange-50 text-orange-700',
  'deep-clean': 'bg-purple-50 text-purple-700',
  'maintenance': 'bg-red-50 text-red-700',
  'turnover': 'bg-green-50 text-green-700',
};

export default function Housekeeping() {
  const [tasksList, setTasksList] = useState(initialTasks);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ roomNumber: '', type: 'daily-clean', assignedTo: '', priority: 'medium', dueDate: '', notes: '' });

  const getStaffName = (id) => {
    const s = staff.find(m => m._id === id);
    return s ? s.name : '—';
  };

  const handleStart = (id) => {
    setTasksList(prev => prev.map(t => t._id === id ? { ...t, status: 'in-progress' } : t));
    toast.success('Task started');
  };

  const handleComplete = (id) => {
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
    setTasksList(prev => prev.map(t => t._id === id ? { ...t, status: 'completed', completedAt: now } : t));
    toast.success('Task completed');
  };

  const handleAdd = () => {
    if (!form.roomNumber || !form.assignedTo) { toast.error('Room number and assignee required'); return; }
    setTasksList(prev => [{ _id: 'hk' + Date.now(), room: null, roomNumber: form.roomNumber, type: form.type, status: 'pending', assignedTo: form.assignedTo, priority: form.priority, dueDate: form.dueDate || new Date().toISOString().split('T')[0], completedAt: null, notes: form.notes }, ...prev]);
    toast.success('Task added');
    setShowModal(false);
    setForm({ roomNumber: '', type: 'daily-clean', assignedTo: '', priority: 'medium', dueDate: '', notes: '' });
  };

  const filtered = tasksList.filter((t) => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (priorityFilter && t.priority !== priorityFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(t.roomNumber || '').toLowerCase().includes(q) && !(t.notes || '').toLowerCase().includes(q) && !getStaffName(t.assignedTo).toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const totalCount = tasksList.length;
  const pendingCount = tasksList.filter(t => t.status === 'pending').length;
  const inProgressCount = tasksList.filter(t => t.status === 'in-progress').length;
  const completedCount = tasksList.filter(t => t.status === 'completed').length;
  const urgentCount = tasksList.filter(t => t.priority === 'urgent' && t.status !== 'completed').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Housekeeping</h1>
          <p className="text-sm text-gray-400 mt-1">{totalCount} task(s)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Total Tasks</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{totalCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-yellow-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Pending</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-blue-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">In Progress</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{inProgressCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-green-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Completed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{completedCount}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-red-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Urgent</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{urgentCount}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <HiFilter className="text-gray-400" size={16} />
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search room, notes, staff..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="deferred">Deferred</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 text-sm">No tasks found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Room</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Task Type</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Assigned To</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Priority</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Due Date</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Completed At</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((t) => (
                <tr key={t._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">{t.roomNumber || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${taskTypeColors[t.type] || ''}`}>{taskTypeLabels[t.type] || t.type}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{getStaffName(t.assignedTo)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${priorityColors[t.priority] || ''}`}>{t.priority}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[t.status] || ''}`}>{t.status === 'in-progress' ? 'In Progress' : t.status}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{t.dueDate || '—'}</td>
                  <td className="px-4 py-3 text-xs text-gray-400">{t.completedAt || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {t.status === 'pending' && (
                        <button onClick={() => handleStart(t._id)} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium hover:bg-blue-100 transition-colors">Start</button>
                      )}
                      {t.status === 'in-progress' && (
                        <button onClick={() => handleComplete(t._id)} className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium hover:bg-green-100 transition-colors">Complete</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-heading text-xl text-olive">Add Housekeeping Task</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Room Number *</label>
                  <input value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Task Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="daily-clean">Daily Clean</option>
                    <option value="checkout-clean">Checkout Clean</option>
                    <option value="deep-clean">Deep Clean</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="turnover">Turnover</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Assigned To *</label>
                  <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="">Select Staff</option>
                    {staff.map(s => <option key={s._id} value={s._id}>{s.name} - {s.role}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Priority</label>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Due Date</label>
                  <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
                  <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleAdd} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">Add Task</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
