import { useParams, Link } from 'react-router-dom';
import { HiArrowLeft, HiPhone, HiMail, HiOfficeBuilding } from 'react-icons/hi';
import { guests, reservations } from '../../data/mockData';

export default function GuestDetails() {
  const { id } = useParams();
  const guest = guests.find(g => g._id === id);
  const guestReservations = reservations.filter(r => r.guest === id);

  if (!guest) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Guest not found</p>
        <Link to="/admin/guests" className="text-gold hover:text-gold-dark font-medium">← Back to Guests</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/guests" className="text-gray-400 hover:text-gray-600"><HiArrowLeft size={22} /></Link>
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">{guest.name}</h1>
          <p className="text-sm text-gray-400 mt-1">Guest since {guest.joinDate}</p>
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
                  {guest.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{guest.name}</p>
                  <p className="text-xs text-gray-400">ID: {guest._id}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <HiPhone size={14} /> {guest.phone}
              </div>
              {guest.email && (
                <div className="flex items-center gap-2 text-gray-600">
                  <HiMail size={14} /> {guest.email}
                </div>
              )}
              {guest.address && (
                <div>
                  <p className="text-gray-400 text-xs">Address</p>
                  <p className="text-gray-700">{guest.address}</p>
                </div>
              )}
              {guest.idType && (
                <div>
                  <p className="text-gray-400 text-xs">{guest.idType}</p>
                  <p className="font-mono text-gray-700">{guest.idNumber}</p>
                </div>
              )}
              {guest.nationality && (
                <div>
                  <p className="text-gray-400 text-xs">Nationality</p>
                  <p className="text-gray-700">{guest.nationality}</p>
                </div>
              )}
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-xs">Loyalty Points</span>
                <span className="text-gold font-bold">{guest.loyaltyPoints}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4">Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gray-800">{guest.totalStays}</p>
                <p className="text-xs text-gray-400">Total Stays</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gold">₹{guest.totalSpent?.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Total Spent</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h2 className="font-heading text-lg font-bold text-gray-800">Reservation History</h2>
            </div>
            {guestReservations.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Room Type</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Check-in</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Check-out</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Nights</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Amount</th>
                      <th className="text-left px-4 py-3 text-xs text-gray-400 font-medium uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guestReservations.map(r => (
                      <tr key={r._id} className="border-t border-gray-50 hover:bg-gray-50/50">
                        <td className="px-4 py-3 text-xs">
                          <p className="font-medium text-gray-800">{r.roomType}</p>
                          <p className="text-gray-400">Room {r.roomNumber}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">{r.checkIn}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{r.checkOut}</td>
                        <td className="px-4 py-3 text-xs text-gray-600">{r.nights}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-gray-700">₹{r.totalAmount?.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            r.status === 'checked-out' ? 'bg-green-100 text-green-700' :
                            r.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            r.status === 'checked-in' ? 'bg-blue-100 text-blue-700' :
                            r.status === 'confirmed' ? 'bg-purple-100 text-purple-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>{r.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400 text-sm">No reservations yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
