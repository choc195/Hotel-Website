import { useState } from 'react';
import toast from 'react-hot-toast';
import { HiChartBar, HiCash, HiDownload, HiClipboardList } from 'react-icons/hi';
import { reservations, payments, restaurantOrders, guests } from '../../data/mockData';

export default function Reports() {
  const [period, setPeriod] = useState('all');

  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const weekAgo = new Date(now - 7 * 86400000).toISOString().split('T')[0];
  const monthAgo = new Date(now - 30 * 86400000).toISOString().split('T')[0];

  const filteredReservations = reservations.filter(r => {
    if (period === 'today') return r.createdAt === today;
    if (period === 'week') return r.createdAt >= weekAgo;
    if (period === 'month') return r.createdAt >= monthAgo;
    return true;
  });

  const filteredPayments = payments.filter(p => {
    if (period === 'today') return p.paidAt === today || p.createdAt === today;
    if (period === 'week') return (p.paidAt || p.createdAt) >= weekAgo;
    if (period === 'month') return (p.paidAt || p.createdAt) >= monthAgo;
    return true;
  });

  const completedReservations = filteredReservations.filter(r => r.status === 'checked-out');
  const pendingReservations = filteredReservations.filter(r => r.status === 'pending');
  const checkedInReservations = filteredReservations.filter(r => r.status === 'checked-in');
  const confirmedReservations = filteredReservations.filter(r => r.status === 'confirmed');
  const cancelledReservations = filteredReservations.filter(r => r.status === 'cancelled');
  const totalRevenue = filteredPayments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  const roomRevenue = filteredPayments.filter(p => p.status === 'completed' && p.type === 'room').reduce((s, p) => s + p.amount, 0);
  const restaurantRevenue = filteredPayments.filter(p => p.status === 'completed' && p.type === 'restaurant').reduce((s, p) => s + p.amount, 0);
  const cashPayments = filteredPayments.filter(p => p.method === 'cash' && p.status === 'completed');
  const onlinePayments = filteredPayments.filter(p => p.method === 'online' && p.status === 'completed');
  const cashTotal = cashPayments.reduce((s, p) => s + p.amount, 0);
  const onlineTotal = onlinePayments.reduce((s, p) => s + p.amount, 0);

  const roomTypeCount = {};
  filteredReservations.forEach(r => {
    if (!roomTypeCount[r.roomType]) roomTypeCount[r.roomType] = { count: 0, revenue: 0 };
    roomTypeCount[r.roomType].count++;
    roomTypeCount[r.roomType].revenue += r.totalAmount || 0;
  });
  const topRoomTypes = Object.entries(roomTypeCount).sort((a, b) => b[1].count - a[1].count).slice(0, 5);

  const exportCSV = () => {
    const headers = ['Reservation ID', 'Guest', 'Room Number', 'Room Type', 'Check-in', 'Check-out', 'Nights', 'Amount', 'Status', 'Payment Status'];
    const rows = filteredReservations.map(r => [r._id, r.guestName, r.roomNumber, r.roomType, r.checkIn, r.checkOut, r.nights, r.totalAmount, r.status, r.paymentStatus]);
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
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Reservations</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{filteredReservations.length}</p>
              <p className="text-[10px] text-gray-400 mt-1">{completedReservations.length} checked-out</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-lg"><HiClipboardList /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Room Revenue</p>
              <p className="text-3xl font-bold text-green-600 mt-1">₹{roomRevenue.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-1">{filteredPayments.filter(p => p.status === 'completed' && p.type === 'room').length} room payments</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-lg"><HiCash /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Restaurant Revenue</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">₹{restaurantRevenue.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400 mt-1">{filteredPayments.filter(p => p.status === 'completed' && p.type === 'restaurant').length} restaurant payments</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg"><HiCash /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><HiClipboardList className="text-gold" /> Reservation Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completed</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-green-500 rounded-full" style={{ width: `${filteredReservations.length ? (completedReservations.length / filteredReservations.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{completedReservations.length}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-yellow-500 rounded-full" style={{ width: `${filteredReservations.length ? (pendingReservations.length / filteredReservations.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{pendingReservations.length}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Checked-in</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${filteredReservations.length ? ((checkedInReservations.length + confirmedReservations.length) / filteredReservations.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{checkedInReservations.length + confirmedReservations.length}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Cancelled</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-red-500 rounded-full" style={{ width: `${filteredReservations.length ? (cancelledReservations.length / filteredReservations.length) * 100 : 0}%` }} /></div>
                <span className="text-sm font-semibold w-8 text-right">{cancelledReservations.length}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-2 font-medium uppercase">Room Type Distribution</p>
            <div className="space-y-1.5">
              {Object.entries(roomTypeCount).sort((a, b) => b[1].count - a[1].count).map(([type, data]) => (
                <div key={type} className="flex justify-between text-sm">
                  <span className="text-gray-600">{type}</span>
                  <span className="font-medium">{data.count} bookings</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><HiChartBar className="text-gold" /> Top Room Types by Bookings</h2>
          {topRoomTypes.length > 0 ? (
            <div className="space-y-3">
              {topRoomTypes.map(([type, data], i) => (
                <div key={type} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-olive/10 text-olive text-xs font-bold flex items-center justify-center">{i + 1}</span>
                      <span className="text-sm font-medium text-gray-800">{type}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-700">₹{data.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-olive rounded-full" style={{ width: `${(data.count / topRoomTypes[0][1].count) * 100}%` }} />
                    </div>
                    <span className="text-[10px] text-gray-400">{data.count} bookings</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400 text-sm">No reservation data</div>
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
