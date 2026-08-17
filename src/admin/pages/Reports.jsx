import { useState } from 'react';
import toast from 'react-hot-toast';
import { HiChartBar, HiCash, HiDownload, HiClipboardList } from 'react-icons/hi';
import { bookings, payments, servicesAdmin } from '../../data/mockData';

export default function Reports() {
  const [period, setPeriod] = useState('all');

  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const weekAgo = new Date(now - 7 * 86400000).toISOString().split('T')[0];
  const monthAgo = new Date(now - 30 * 86400000).toISOString().split('T')[0];

  const filteredBookings = bookings.filter(b => {
    if (period === 'today') return b.date === today;
    if (period === 'week') return b.date >= weekAgo;
    if (period === 'month') return b.date >= monthAgo;
    return true;
  });

  const filteredPayments = payments.filter(p => {
    if (period === 'today') return p.paidAt === today || p.createdAt === today;
    if (period === 'week') return (p.paidAt || p.createdAt) >= weekAgo;
    if (period === 'month') return (p.paidAt || p.createdAt) >= monthAgo;
    return true;
  });

  const completedBookings = filteredBookings.filter(b => b.status === 'completed');
  const pendingBookings = filteredBookings.filter(b => b.status === 'pending');
  const cancelledBookings = filteredBookings.filter(b => b.status === 'cancelled');
  const totalRevenue = filteredPayments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  const cashPayments = filteredPayments.filter(p => p.method === 'cash' && p.status === 'completed');
  const onlinePayments = filteredPayments.filter(p => p.method === 'online' && p.status === 'completed');
  const cashTotal = cashPayments.reduce((s, p) => s + p.amount, 0);
  const onlineTotal = onlinePayments.reduce((s, p) => s + p.amount, 0);

  const routeCount = {};
  filteredBookings.forEach(b => {
    const route = `${b.pickup} → ${b.drop}`;
    if (!routeCount[route]) routeCount[route] = { count: 0, revenue: 0 };
    routeCount[route].count++;
    routeCount[route].revenue += b.estimatedFare || 0;
  });
  const topRoutes = Object.entries(routeCount).sort((a, b) => b[1].count - a[1].count).slice(0, 5);

  const cabTypeCount = {};
  filteredBookings.forEach(b => {
    if (!cabTypeCount[b.cabType]) cabTypeCount[b.cabType] = 0;
    cabTypeCount[b.cabType]++;
  });

  const exportCSV = () => {
    const headers = ['Booking ID', 'Customer', 'Route', 'Date', 'Cab Type', 'Fare', 'Status', 'Payment Status'];
    const rows = filteredBookings.map(b => [b._id, b.customerName, `${b.pickup} → ${b.drop}`, b.date, b.cabType, b.estimatedFare, b.status, b.paymentStatus]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `report-${period}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Reports</h1>
          <p className="text-sm text-gray-400 mt-1">Business insights and analytics</p>
        </div>
        <div className="flex gap-3">
          <button onClick={exportCSV} className="bg-olive text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-olive-dark transition-colors flex items-center gap-2 shadow-lg shadow-olive/10">
            <HiDownload /> Export CSV
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {[{ key: 'today', label: 'Today' }, { key: 'week', label: 'This Week' }, { key: 'month', label: 'This Month' }, { key: 'all', label: 'All Time' }].map(p => (
          <button key={p.key} onClick={() => setPeriod(p.key)} className={`text-sm px-4 py-2 rounded-xl font-medium transition-all ${period === p.key ? 'bg-olive text-white shadow-lg shadow-olive/20' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">₹{totalRevenue.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-1">{filteredPayments.filter(p => p.status === 'completed').length} payments</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-amber-500 flex items-center justify-center text-white shadow-lg"><HiCash /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{filteredBookings.length}</p>
              <p className="text-[10px] text-gray-400 mt-1">{completedBookings.length} completed</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-lg"><HiClipboardList /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Cash Collected</p>
              <p className="text-3xl font-bold text-green-600 mt-1">₹{cashTotal.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-1">{cashPayments.length} cash payments</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-lg"><HiCash /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Online Collected</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">₹{onlineTotal.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-1">{onlinePayments.length} online payments</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg"><HiCash /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><HiClipboardList className="text-gold" /> Booking Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completed</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-green-500 rounded-full" style={{ width: `${filteredBookings.length ? (completedBookings.length / filteredBookings.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{completedBookings.length}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-yellow-500 rounded-full" style={{ width: `${filteredBookings.length ? (pendingBookings.length / filteredBookings.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{pendingBookings.length}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Cancelled</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-red-500 rounded-full" style={{ width: `${filteredBookings.length ? (cancelledBookings.length / filteredBookings.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{cancelledBookings.length}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-2 font-medium uppercase">Cab Type Distribution</p>
            <div className="space-y-1.5">
              {Object.entries(cabTypeCount).sort((a, b) => b[1] - a[1]).map(([type, count]) => (
                <div key={type} className="flex justify-between text-sm">
                  <span className="text-gray-600">{type}</span>
                  <span className="font-medium">{count} bookings</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><HiChartBar className="text-gold" /> Top Routes</h2>
          {topRoutes.length > 0 ? (
            <div className="space-y-3">
              {topRoutes.map(([route, data], i) => (
                <div key={route} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-olive/10 text-olive text-xs font-bold flex items-center justify-center">{i + 1}</span>
                      <span className="text-sm font-medium text-gray-800">{route}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-700">₹{data.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-olive rounded-full" style={{ width: `${(data.count / topRoutes[0][1].count) * 100}%` }} />
                    </div>
                    <span className="text-[10px] text-gray-400">{data.count} trips</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400 text-sm">No route data</div>
          )}

          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-2 font-medium uppercase">Payment Breakdown</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> Cash</span>
                <span className="font-medium">₹{cashTotal.toLocaleString()} ({filteredPayments.length ? Math.round((cashTotal / (cashTotal + onlineTotal || 1)) * 100) : 0}%)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" /> Online</span>
                <span className="font-medium">₹{onlineTotal.toLocaleString()} ({filteredPayments.length ? Math.round((onlineTotal / (cashTotal + onlineTotal || 1)) * 100) : 0}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
