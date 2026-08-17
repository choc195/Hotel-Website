import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSearch } from 'react-icons/hi';
import { staffMembers as initialStaff } from '../../data/mockData';

const statusColors = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-red-100 text-red-700',
};

const departments = ['Front Desk', 'Housekeeping', 'Kitchen', 'Restaurant', 'Maintenance', 'Management'];
const shifts = ['morning', 'evening', 'night'];

export default function Staff() {
  const [staffList, setStaffList] = useState(initialStaff);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [shiftFilter, setShiftFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const emptyForm = { name: '', role: '', phone: '', email: '', department: 'Front Desk', shift: 'morning', salary: '', status: 'active' };
  const [form, setForm] = useState(emptyForm);

  const openNew = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (s) => { setEditing(s); setForm({ name: s.name, role: s.role, phone: s.phone, email: s.email || '', department: s.department, shift: s.shift, salary: s.salary || '', status: s.status }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name || !form.phone) { toast.error('Name and phone required'); return; }
    if (editing) {
      setStaffList(prev => prev.map(s => s._id === editing._id ? { ...s, ...form, salary: parseFloat(form.salary) || 0 } : s));
      toast.success('Staff updated');
    } else {
      setStaffList(prev => [{ _id: 's' + Date.now(), ...form, salary: parseFloat(form.salary) || 0, joinDate: new Date().toISOString().split('T')[0], rating: 0 }, ...prev]);
      toast.success('Staff added');
    }
    setShowModal(false);
  };

  const toggleStatus = (id) => {
    setStaffList(prev => prev.map(s => s._id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s));
    toast.success('Status updated');
  };

  const filtered = staffList.filter((s) => {
    if (deptFilter && s.department !== deptFilter) return false;
    if (shiftFilter && s.shift !== shiftFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(s.name || '').toLowerCase().includes(q) && !(s.role || '').toLowerCase().includes(q) && !(s.department || '').toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Staff</h1>
          <p className="text-sm text-gray-400 mt-1">{staffList.length} member(s)</p>
        </div>
        <button onClick={openNew} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
          <HiPlus /> Add Staff
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 items-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, role, department..." className="w-full border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Departments</option>
          {departments.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={shiftFilter} onChange={(e) => setShiftFilter(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/30 bg-gray-50">
          <option value="">All Shifts</option>
          {shifts.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 text-sm">No staff found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Name</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Role</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Department</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Phone</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Email</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Shift</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase tracking-wider">Rating</th>
                <th className="text-right px-4 py-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((s) => (
                <tr key={s._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-olive/10 flex items-center justify-center text-olive font-bold text-sm">{s.name?.charAt(0)}</div>
                      <div>
                        <p className="font-medium text-gray-800">{s.name}</p>
                        <p className="text-xs text-gray-400">₹{(s.salary || 0).toLocaleString()}/mo</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.role}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-olive/5 text-olive px-2 py-0.5 rounded-full font-medium">{s.department}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.phone}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{s.email}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium capitalize">{s.shift}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleStatus(s._id)} className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[s.status]}`}>
                      {s.status === 'active' ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">★ {s.rating}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(s)} className="text-xs text-gold hover:text-gold-dark font-medium">Edit</button>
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
                <h2 className="font-heading text-xl text-olive">{editing ? 'Edit' : 'Add'} Staff</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiX size={24} /></button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Role *</label>
                  <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Phone *</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Shift</label>
                  <select value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    {shifts.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Salary (₹)</label>
                  <input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gold outline-none bg-white">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 justify-end mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm">Cancel</button>
                <button onClick={handleSave} className="px-6 py-2 bg-olive text-white rounded-lg font-medium hover:bg-olive-dark text-sm">{editing ? 'Update' : 'Add Staff'}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
