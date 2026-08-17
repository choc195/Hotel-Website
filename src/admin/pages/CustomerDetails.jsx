import { useParams, Link } from 'react-router-dom';
import { HiArrowLeft, HiPhone, HiMail, HiOfficeBuilding } from 'react-icons/hi';
import { customers, bookings } from '../../data/mockData';

export default function CustomerDetails() {
  const { id } = useParams();
  const customer = customers.find(c => c._id === id);
  const customerBookings = bookings.filter(b => b.customer === id);

  if (!customer) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Customer not found</p>
        <Link to="/admin/customers" className="text-gold hover:text-gold-dark font-medium">← Back to Customers</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/customers" className="text-gray-400 hover:text-gray-600"><HiArrowLeft size={22} /></Link>
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">{customer.name}</h1>
          <p className="text-sm text-gray-400 mt-1">Customer since {customer.joinDate}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiOfficeBuilding className="text-gold" /> Profile
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-heading font-bold text-lg">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{customer.name}</p>
                  <p className="text-xs text-gray-400">ID: {customer._id}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <HiPhone size={14} /> {customer.mobile}
              </div>
              {customer.email && (
                <div className="flex items-center gap-2 text-gray-600">
                  <HiMail size={14} /> {customer.email}
                </div>
              )}
              {customer.address && (
                <div>
                  <p className="text-gray-400 text-xs">Address</p>
                  <p className="text-gray-700">{customer.address}</p>
                </div>
              )}
              {customer.idType && (
                <div>
                  <p className="text-gray-400 text-xs">{customer.idType}</p>
                  <p className="font-mono text-gray-700">{customer.idNumber}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4">Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gray-800">{customer.totalBookings}</p>
                <p className="text-xs text-gray-400">Total Bookings</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gold">₹{customer.totalSpent?.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Total Spent</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="font-heading text-lg font-bold text-gray-800">Booking History</h2>
            </div>
            {customerBookings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Route</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Date</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Cab</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Fare</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerBookings.map(b => (
                      <tr key={b._id} className="border-t border-gray-50 hover:bg-gray-50/50">
                        <td className="px-4 py-3 text-xs">
                          <p className="font-medium text-gray-800">{b.pickup} → {b.drop}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">{b.date}</td>
                        <td className="px-4 py-3 text-xs text-olive font-medium">{b.cabType}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-700">₹{b.estimatedFare?.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            b.status === 'completed' ? 'bg-green-100 text-green-700' :
                            b.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            b.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>{b.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400 text-sm">No bookings yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
