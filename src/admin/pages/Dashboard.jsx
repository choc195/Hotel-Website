import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiClipboardList, HiClock, HiUserGroup, HiCash, HiClipboardCheck } from 'react-icons/hi';
import { bookings, payments, drivers } from '../../data/mockData';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Dashboard() {
  const today = new Date().toISOString().split('T')[0];
  const todayBookings = bookings.filter(b => b.date === today);
  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const activeDrivers = drivers.filter(d => d.status === 'available' || d.status === 'on-trip');
  const totalRevenue = payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  const completedToday = bookings.filter(b => b.status === 'completed' && b.date === today).length;

  const kpis = [
    { label: "Today's Bookings", value: todayBookings.length, icon: <HiClipboardList />, color: 'from-blue-500 to-cyan-500', desc: 'Trips booked today' },
    { label: 'Pending Bookings', value: pendingBookings.length, icon: <HiClock />, color: 'from-orange-500 to-amber-500', desc: 'Awaiting confirmation' },
    { label: 'Active Drivers', value: activeDrivers.length, icon: <HiUserGroup />, color: 'from-green-500 to-emerald-500', desc: 'Available + on-trip' },
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: <HiCash />, color: 'from-gold to-amber-500', desc: 'All completed payments' },
    { label: 'Completed Today', value: completedToday, icon: <HiClipboardCheck />, color: 'from-purple-500 to-pink-500', desc: 'Trips completed today' },
  ];

  const recentBookings = [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-lg font-bold text-gray-800">Recent Bookings</h2>
            <p className="text-xs text-gray-400 mt-0.5">Latest 5 booking activities</p>
          </div>
          <Link to="/admin/bookings" className="text-sm text-gold font-medium hover:text-gold-dark transition-colors">View All →</Link>
        </div>
        {recentBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Customer</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Route</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Cab Type</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Status</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Fare</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b) => (
                  <tr key={b._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-gray-800">{b.customerName}</p>
                      <p className="text-xs text-gray-400">{b.customerPhone}</p>
                    </td>
                    <td className="p-4 text-gray-500 text-xs">{b.pickup} → {b.drop}</td>
                    <td className="p-4">
                      <span className="text-xs font-medium text-olive">{b.cabType}</span>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[b.status] || 'bg-gray-100 text-gray-600'}`}>{b.status}</span>
                    </td>
                    <td className="p-4 font-semibold text-gray-700">₹{b.estimatedFare?.toLocaleString()}</td>
                    <td className="p-4 text-gray-400 text-xs">{b.date} · {b.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-gray-400">
            <p className="text-lg mb-1">No bookings yet</p>
            <p className="text-sm">Bookings will appear here once customers start booking rides.</p>
          </div>
        )}
      </div>
    </div>
  );
}
