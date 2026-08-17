import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { HiArrowLeft, HiPhone, HiUser, HiOfficeBuilding, HiCash, HiTruck } from 'react-icons/hi';
import { bookings as initialBookings } from '../../data/mockData';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function BookingDetails() {
  const { id } = useParams();
  const [bookingsList, setBookingsList] = useState(initialBookings);
  const booking = bookingsList.find(b => b._id === id);

  if (!booking) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Booking not found</p>
        <Link to="/admin/bookings" className="text-gold hover:text-gold-dark font-medium">← Back to Bookings</Link>
      </div>
    );
  }

  const updateStatus = (status) => {
    setBookingsList(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    toast.success(`Booking ${status}`);
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/bookings" className="text-gray-400 hover:text-gray-600"><HiArrowLeft size={22} /></Link>
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-800">Booking #{booking._id}</h1>
          <p className="text-sm text-gray-400 mt-1">Created on {booking.createdAt}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiOfficeBuilding className="text-gold" /> Trip Details
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs">Pickup</p>
                <p className="font-medium text-gray-800">{booking.pickup}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Drop</p>
                <p className="font-medium text-gray-800">{booking.drop}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Date & Time</p>
                <p className="font-medium text-gray-800">{booking.date} at {booking.time}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Distance</p>
                <p className="font-medium text-gray-800">{booking.distance}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Trip Type</p>
                <p className="font-medium text-gray-800 capitalize">{booking.tripType}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Passengers</p>
                <p className="font-medium text-gray-800">{booking.passengers}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Cab Type</p>
                <p className="font-medium text-olive">{booking.cabType}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Vehicle No</p>
                <p className="font-medium text-gray-800 font-mono">{booking.vehicleNo || '—'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Booking Source</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${booking.source === 'website' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{booking.source}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiTruck className="text-gold" /> Driver Info
            </h2>
            {booking.driverName ? (
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400 text-xs">Driver Name</p>
                  <p className="font-medium text-gray-800">{booking.driverName}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Driver ID</p>
                  <p className="font-medium text-gray-800 font-mono">{booking.driver || '—'}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400">No driver assigned yet</p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiUser className="text-gold" /> Customer
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-400 text-xs">Name</p>
                <p className="font-medium text-gray-800">{booking.customerName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs">Phone</p>
                <p className="font-medium text-gray-800 flex items-center gap-1"><HiPhone size={12} /> {booking.customerPhone}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <HiCash className="text-gold" /> Payment
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Fare</span>
                <span className="font-bold text-lg text-gray-800">₹{booking.estimatedFare?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Final Fare</span>
                <span className="font-bold text-lg text-gold">₹{booking.finalFare?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Status</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{booking.paymentStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Method</span>
                <span className="font-medium text-gray-800 capitalize">{booking.paymentMethod || '—'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-heading text-lg font-bold text-gray-800 mb-4">Status</h2>
            <div className="mb-4">
              <span className={`text-sm px-3 py-1.5 rounded-full font-medium ${statusColors[booking.status]}`}>{booking.status}</span>
            </div>
            <div className="space-y-2">
              {booking.status === 'pending' && (
                <button onClick={() => updateStatus('confirmed')} className="w-full bg-blue-500 text-white py-2.5 rounded-xl font-medium hover:bg-blue-600 transition-colors text-sm">Confirm Booking</button>
              )}
              {booking.status === 'confirmed' && (
                <button onClick={() => updateStatus('completed')} className="w-full bg-green-500 text-white py-2.5 rounded-xl font-medium hover:bg-green-600 transition-colors text-sm">Mark Completed</button>
              )}
              {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                <button onClick={() => { updateStatus('cancelled'); }} className="w-full bg-red-500 text-white py-2.5 rounded-xl font-medium hover:bg-red-600 transition-colors text-sm">Cancel Booking</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
