import { Link } from 'react-router-dom';
import { HiCalendar, HiClock, HiClipboardCheck, HiCash, HiClipboardList, HiAdjustments } from 'react-icons/hi';
import { reservations, payments, housekeepingTasks, restaurantOrders } from '../../data/mockData';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  'checked-in': 'bg-green-100 text-green-700',
  'checked-out': 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Dashboard() {
  const today = new Date().toISOString().split('T')[0];

  const todayArrivals = reservations.filter(
    (r) => r.checkIn === today && (r.status === 'checked-in' || r.status === 'confirmed')
  );
  const activeStays = reservations.filter((r) => r.status === 'checked-in');
  const pendingReservations = reservations.filter((r) => r.status === 'pending');
  const totalRevenue = payments
    .filter((p) => p.status === 'completed')
    .reduce((s, p) => s + p.amount, 0);
  const todaysOrders = restaurantOrders.filter((o) => o.createdAt === today);
  const pendingHousekeeping = housekeepingTasks.filter(
    (t) => t.status === 'pending' || t.status === 'in-progress'
  );

  const kpis = [
    { label: "Today's Arrivals", value: todayArrivals.length, icon: <HiCalendar />, color: 'from-blue-500 to-cyan-500', desc: 'Check-ins scheduled today' },
    { label: 'Active Stays', value: activeStays.length, icon: <HiClipboardCheck />, color: 'from-green-500 to-emerald-500', desc: 'Currently checked-in guests' },
    { label: 'Pending Reservations', value: pendingReservations.length, icon: <HiClock />, color: 'from-orange-500 to-amber-500', desc: 'Awaiting confirmation' },
    { label: 'Total Revenue', value: `\u20B9${totalRevenue.toLocaleString()}`, icon: <HiCash />, color: 'from-gold to-amber-500', desc: 'All completed payments' },
    { label: 'Restaurant Orders', value: todaysOrders.length, icon: <HiClipboardList />, color: 'from-purple-500 to-pink-500', desc: 'Orders placed today' },
    { label: 'Pending Housekeeping', value: pendingHousekeeping.length, icon: <HiAdjustments />, color: 'from-rose-500 to-red-500', desc: 'Tasks pending or in-progress' },
  ];

  const recentReservations = [...reservations]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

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
            <h2 className="font-heading text-lg font-bold text-gray-800">Recent Reservations</h2>
            <p className="text-xs text-gray-400 mt-0.5">Latest 5 reservation activities</p>
          </div>
          <Link to="/admin/reservations" className="text-sm text-gold font-medium hover:text-gold-dark transition-colors">View All →</Link>
        </div>
        {recentReservations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Guest</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Room</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Check-in</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Check-out</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Nights</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Amount</th>
                  <th className="text-left p-4 text-xs text-gray-400 font-medium uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentReservations.map((r) => (
                  <tr key={r._id} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-gray-800">{r.guestName}</p>
                      <p className="text-xs text-gray-400">{r.guestPhone}</p>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-medium text-olive">{r.roomType}</span>
                      <p className="text-[10px] text-gray-300">Room {r.roomNumber}</p>
                    </td>
                    <td className="p-4 text-gray-500 text-xs">{r.checkIn}</td>
                    <td className="p-4 text-gray-500 text-xs">{r.checkOut}</td>
                    <td className="p-4 text-gray-500 text-xs">{r.nights}</td>
                    <td className="p-4 font-semibold text-gray-700">{'\u20B9'}{r.totalAmount?.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[r.status] || 'bg-gray-100 text-gray-600'}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-gray-400">
            <p className="text-lg mb-1">No reservations yet</p>
            <p className="text-sm">Reservations will appear here once guests start booking rooms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
