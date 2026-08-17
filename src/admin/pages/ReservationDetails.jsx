import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { HiArrowLeft, HiPhone, HiUser, HiCash, HiHome } from 'react-icons/hi';
import { reservations as initialReservations, guests } from '../../data/mockData';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  'checked-in': 'bg-green-100 text-green-700',
  'checked-out': 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
};

export default function ReservationDetails() {
  const { id } = useParams();
  const [reservationsList, setReservationsList] = useState(initialReservations);
  const reservation = reservationsList.find(r => r._id === id);

  if (!reservation) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Reservation not found</p>
        <Link to="/admin/reservations" className="text-gold hover:text-gold-dark font-medium">← Back to Reservations</Link>
      </div>
    );
  }

  const guest = guests.find(g => g._id === reservation.guest);

  const updateStatus = (status) => {
    setReservationsList(prev => prev.map(r => r._id === id ? { ...r, status } : r));
    toast.success(`Reservation ${status}`);
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/reservations" className="text-gray-400 hover:text-gray-600"><HiArrowLeft size={22} /></Link>
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Reservation #{reservation._id}</h1>
          <p className="text-sm text-gray-400 mt-1">Created on {reservation.createdAt}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiHome className="text-gold" /> Room & Stay Details
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs">Room Type</p>
                <p className="font-medium text-olive">{reservation.roomType}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Room Number</p>
                <p className="font-medium text-gray-800 font-mono">{reservation.roomNumber}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Check-in</p>
                <p className="font-medium text-gray-800">{reservation.checkIn}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Check-out</p>
                <p className="font-medium text-gray-800">{reservation.checkOut}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Nights</p>
                <p className="font-medium text-gray-800">{reservation.nights}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Adults</p>
                <p className="font-medium text-gray-800">{reservation.adults}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Children</p>
                <p className="font-medium text-gray-800">{reservation.children}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Booking Source</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${reservation.source === 'website' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{reservation.source}</span>
              </div>
              <div className="md:col-span-2">
                <p className="text-gray-400 text-xs">Special Requests</p>
                <p className="font-medium text-gray-800">{reservation.specialRequests || '—'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiUser className="text-gold" /> Guest Info
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs">Name</p>
                <p className="font-medium text-gray-800">{reservation.guestName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Phone</p>
                <p className="font-medium text-gray-800 flex items-center gap-1"><HiPhone size={12} /> {reservation.guestPhone}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Email</p>
                <p className="font-medium text-gray-800">{guest?.email || '—'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiCash className="text-gold" /> Payment
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Amount</span>
                <span className="font-bold text-lg text-gray-800">₹{reservation.totalAmount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Paid Amount</span>
                <span className="font-bold text-lg text-gold">₹{reservation.paidAmount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Balance</span>
                <span className="font-bold text-lg text-red-500">₹{(reservation.totalAmount - reservation.paidAmount)?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Status</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${reservation.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : reservation.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{reservation.paymentStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Method</span>
                <span className="font-medium text-gray-800 capitalize">{reservation.paymentMethod || '—'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4">Status</h2>
            <div className="mb-4">
              <span className={`text-sm px-3 py-1.5 rounded-full font-medium ${statusColors[reservation.status]}`}>{reservation.status}</span>
            </div>
            <div className="space-y-2">
              {reservation.status === 'pending' && (
                <button onClick={() => updateStatus('confirmed')} className="w-full bg-blue-500 text-white py-2.5 rounded-xl font-medium hover:bg-blue-600 transition-colors text-sm">Confirm Reservation</button>
              )}
              {reservation.status === 'confirmed' && (
                <button onClick={() => updateStatus('checked-in')} className="w-full bg-green-500 text-white py-2.5 rounded-xl font-medium hover:bg-green-600 transition-colors text-sm">Check In</button>
              )}
              {reservation.status === 'checked-in' && (
                <button onClick={() => updateStatus('checked-out')} className="w-full bg-gray-500 text-white py-2.5 rounded-xl font-medium hover:bg-gray-600 transition-colors text-sm">Check Out</button>
              )}
              {reservation.status !== 'checked-out' && reservation.status !== 'cancelled' && (
                <button onClick={() => { updateStatus('cancelled'); }} className="w-full bg-red-500 text-white py-2.5 rounded-xl font-medium hover:bg-red-600 transition-colors text-sm">Cancel Reservation</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
