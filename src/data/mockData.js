export const cabCategories = [
  {
    _id: 'cat1',
    name: 'Sedan',
    description: 'Comfortable sedans for daily commutes and airport transfers',
    basePrice: 12,
    perKm: 12,
    baseFare: 250,
    maxPassengers: 4,
    luggageCapacity: '2 bags',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=600&q=80',
    amenities: ['AC', 'Music System', 'Phone Charger', 'Water Bottle'],
    isActive: true,
    vehicles: ['MH-12-AB-1234', 'MH-12-CD-5678'],
  },
  {
    _id: 'cat2',
    name: 'SUV',
    description: 'Spacious SUVs for family trips and outstation travel',
    basePrice: 18,
    perKm: 18,
    baseFare: 400,
    maxPassengers: 6,
    luggageCapacity: '4 bags',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80',
    amenities: ['AC', 'Music System', 'Phone Charger', 'Water Bottle', 'Extra Legroom'],
    isActive: true,
    vehicles: ['MH-12-EF-9012', 'MH-12-GH-3456'],
  },
  {
    _id: 'cat3',
    name: 'Premium',
    description: 'Luxury vehicles for executive travel and special occasions',
    basePrice: 25,
    perKm: 25,
    baseFare: 600,
    maxPassengers: 4,
    luggageCapacity: '3 bags',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
    amenities: ['AC', 'Premium Music', 'Phone Charger', 'Water Bottle', 'WiFi', 'Leather Seats'],
    isActive: true,
    vehicles: ['MH-12-IJ-7890'],
  },
  {
    _id: 'cat4',
    name: 'Tempo Traveller',
    description: 'Group travel for large families and corporate outings',
    basePrice: 22,
    perKm: 22,
    baseFare: 800,
    maxPassengers: 12,
    luggageCapacity: '8 bags',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80',
    amenities: ['AC', 'Music System', 'Phone Charger', 'Water Bottle', 'Pushback Seats', 'Curtains'],
    isActive: true,
    vehicles: ['MH-12-KL-2345'],
  },
];

export const fleetVehicles = [
  { _id: 'v1', vehicleNo: 'MH-12-AB-1234', category: 'cat1', categoryName: 'Sedan', model: 'Maruti Dzire', color: 'White', year: 2023, status: 'available', driver: 'd1', driverName: 'Ramesh Kumar', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=400&q=80' },
  { _id: 'v2', vehicleNo: 'MH-12-CD-5678', category: 'cat1', categoryName: 'Sedan', model: 'Hyundai Aura', color: 'Silver', year: 2023, status: 'on-trip', driver: 'd2', driverName: 'Suresh Yadav', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=400&q=80' },
  { _id: 'v3', vehicleNo: 'MH-12-EF-9012', category: 'cat2', categoryName: 'SUV', model: 'Maruti Brezza', color: 'Red', year: 2024, status: 'available', driver: 'd3', driverName: 'Ajay Singh', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&q=80' },
  { _id: 'v4', vehicleNo: 'MH-12-GH-3456', category: 'cat2', categoryName: 'SUV', model: 'Hyundai Creta', color: 'Black', year: 2024, status: 'maintenance', driver: null, driverName: null, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&q=80' },
  { _id: 'v5', vehicleNo: 'MH-12-IJ-7890', category: 'cat3', categoryName: 'Premium', model: 'Toyota Innova Crysta', color: 'White', year: 2024, status: 'available', driver: 'd4', driverName: 'Vikram Patel', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=80' },
  { _id: 'v6', vehicleNo: 'MH-12-KL-2345', category: 'cat4', categoryName: 'Tempo Traveller', model: 'Force Traveller', color: 'White', year: 2022, status: 'on-trip', driver: 'd5', driverName: 'Deepak Verma', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&q=80' },
  { _id: 'v7', vehicleNo: 'MH-12-MN-6789', category: 'cat1', categoryName: 'Sedan', model: 'Honda Amaze', color: 'Blue', year: 2023, status: 'available', driver: 'd6', driverName: 'Prakash Jha', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=400&q=80' },
  { _id: 'v8', vehicleNo: 'MH-12-OP-0123', category: 'cat2', categoryName: 'SUV', model: 'Tata Nexon', color: 'Grey', year: 2024, status: 'available', driver: 'd7', driverName: 'Manoj Tiwari', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&q=80' },
];

export const drivers = [
  { _id: 'd1', name: 'Ramesh Kumar', phone: '9876543210', email: 'ramesh@yourcabco.com', licenseNo: 'BR07-2019-0012345', licenseExpiry: '2029-05-15', vehicle: 'v1', vehicleNo: 'MH-12-AB-1234', status: 'available', rating: 4.8, totalTrips: 342, joinDate: '2022-03-15', avatar: null, address: 'Siwan, Bihar' },
  { _id: 'd2', name: 'Suresh Yadav', phone: '9876543211', email: 'suresh@yourcabco.com', licenseNo: 'BR07-2020-0012346', licenseExpiry: '2030-08-20', vehicle: 'v2', vehicleNo: 'MH-12-CD-5678', status: 'on-trip', rating: 4.6, totalTrips: 218, joinDate: '2022-07-10', avatar: null, address: 'Gorakhpur, UP' },
  { _id: 'd3', name: 'Ajay Singh', phone: '9876543212', email: 'ajay@yourcabco.com', licenseNo: 'BR07-2021-0012347', licenseExpiry: '2031-01-10', vehicle: 'v3', vehicleNo: 'MH-12-EF-9012', status: 'available', rating: 4.9, totalTrips: 456, joinDate: '2021-11-05', avatar: null, address: 'Patna, Bihar' },
  { _id: 'd4', name: 'Vikram Patel', phone: '9876543213', email: 'vikram@yourcabco.com', licenseNo: 'MH12-2018-0056789', licenseExpiry: '2028-12-01', vehicle: 'v5', vehicleNo: 'MH-12-IJ-7890', status: 'available', rating: 4.7, totalTrips: 589, joinDate: '2020-06-20', avatar: null, address: 'Chapra, Bihar' },
  { _id: 'd5', name: 'Deepak Verma', phone: '9876543214', email: 'deepak@yourcabco.com', licenseNo: 'BR07-2022-0012348', licenseExpiry: '2032-03-25', vehicle: 'v6', vehicleNo: 'MH-12-KL-2345', status: 'on-trip', rating: 4.5, totalTrips: 127, joinDate: '2023-01-15', avatar: null, address: 'Muzaffarpur, Bihar' },
  { _id: 'd6', name: 'Prakash Jha', phone: '9876543215', email: 'prakash@yourcabco.com', licenseNo: 'BR07-2019-0012349', licenseExpiry: '2029-09-30', vehicle: 'v7', vehicleNo: 'MH-12-MN-6789', status: 'available', rating: 4.4, totalTrips: 198, joinDate: '2022-08-01', avatar: null, address: 'Arrah, Bihar' },
  { _id: 'd7', name: 'Manoj Tiwari', phone: '9876543216', email: 'manoj@yourcabco.com', licenseNo: 'BR07-2023-0012350', licenseExpiry: '2033-06-12', vehicle: 'v8', vehicleNo: 'MH-12-OP-0123', status: 'off-duty', rating: 4.3, totalTrips: 56, joinDate: '2024-02-10', avatar: null, address: 'Buxar, Bihar' },
];

export const customers = [
  { _id: 'c1', name: 'Amit Sharma', mobile: '9123456780', email: 'amit.sharma@gmail.com', totalBookings: 8, totalSpent: 12400, lastBooking: '2026-08-10', joinDate: '2025-01-15', address: 'Station Road, Siwan', idType: 'aadhaar', idNumber: '1234-5678-9012' },
  { _id: 'c2', name: 'Priya Gupta', mobile: '9123456781', email: 'priya.gupta@yahoo.com', totalBookings: 15, totalSpent: 28500, lastBooking: '2026-08-14', joinDate: '2024-06-20', address: 'Maharajganj, Siwan', idType: 'aadhaar', idNumber: '2345-6789-0123' },
  { _id: 'c3', name: 'Rajesh Singh', mobile: '9123456782', email: 'rajesh.singh@gmail.com', totalBookings: 3, totalSpent: 4200, lastBooking: '2026-07-28', joinDate: '2025-11-10', address: 'Gopalganj, Bihar', idType: 'driving-license', idNumber: 'BR07-2020-0056789' },
  { _id: 'c4', name: 'Neha Kumari', mobile: '9123456783', email: 'neha.k@outlook.com', totalBookings: 22, totalSpent: 45800, lastBooking: '2026-08-16', joinDate: '2024-03-05', address: 'Bhagwanpur, Siwan', idType: 'aadhaar', idNumber: '3456-7890-1234' },
  { _id: 'c5', name: 'Vikash Pandey', mobile: '9123456784', email: 'vikash.p@gmail.com', totalBookings: 5, totalSpent: 8900, lastBooking: '2026-08-12', joinDate: '2025-07-18', address: 'Ratanpur, Chapra', idType: 'passport', idNumber: 'A1234567' },
  { _id: 'c6', name: 'Sunita Devi', mobile: '9123456785', email: null, totalBookings: 1, totalSpent: 1800, lastBooking: '2026-06-20', joinDate: '2026-06-20', address: 'Lakshimpur, Siwan', idType: null, idNumber: null },
  { _id: 'c7', name: 'Mohammad Irfan', mobile: '9123456786', email: 'irfan.m@gmail.com', totalBookings: 11, totalSpent: 19800, lastBooking: '2026-08-15', joinDate: '2024-09-12', address: 'Hussainganj, Siwan', idType: 'aadhaar', idNumber: '4567-8901-2345' },
  { _id: 'c8', name: 'Ankit Rai', mobile: '9123456787', email: 'ankit.rai@gmail.com', totalBookings: 7, totalSpent: 11200, lastBooking: '2026-08-08', joinDate: '2025-04-22', address: 'Darauli, Siwan', idType: 'driving-license', idNumber: 'BR07-2021-0098765' },
];

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const dayAfterTomorrow = new Date(Date.now() + 172800000).toISOString().split('T')[0];

export const bookings = [
  { _id: 'b1', customer: 'c1', customerName: 'Amit Sharma', customerPhone: '9123456780', pickup: 'Siwan', drop: 'Patna Airport', date: today, time: '06:00', cabType: 'Sedan', vehicleNo: 'MH-12-AB-1234', driver: 'd1', driverName: 'Ramesh Kumar', distance: '170 km', estimatedFare: 2200, finalFare: 2200, status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', createdAt: twoDaysAgo, tripType: 'one-way', passengers: 2 },
  { _id: 'b2', customer: 'c2', customerName: 'Priya Gupta', customerPhone: '9123456781', pickup: 'Siwan', drop: 'Gorakhpur', date: today, time: '08:30', cabType: 'SUV', vehicleNo: 'MH-12-EF-9012', driver: 'd3', driverName: 'Ajay Singh', distance: '145 km', estimatedFare: 2900, finalFare: 2900, status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'cash', source: 'phone', createdAt: yesterday, tripType: 'one-way', passengers: 4 },
  { _id: 'b3', customer: 'c4', customerName: 'Neha Kumari', customerPhone: '9123456783', pickup: 'Patna', drop: 'Siwan', date: today, time: '14:00', cabType: 'Premium', vehicleNo: 'MH-12-IJ-7890', driver: 'd4', driverName: 'Vikram Patel', distance: '170 km', estimatedFare: 3800, finalFare: 3800, status: 'pending', paymentStatus: 'pending', paymentMethod: null, source: 'website', createdAt: today, tripType: 'one-way', passengers: 1 },
  { _id: 'b4', customer: 'c5', customerName: 'Vikash Pandey', customerPhone: '9123456784', pickup: 'Siwan', drop: 'Chapra', date: tomorrow, time: '09:00', cabType: 'Sedan', vehicleNo: 'MH-12-MN-6789', driver: 'd6', driverName: 'Prakash Jha', distance: '65 km', estimatedFare: 1050, finalFare: 1050, status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', createdAt: yesterday, tripType: 'one-way', passengers: 3 },
  { _id: 'b5', customer: 'c7', customerName: 'Mohammad Irfan', customerPhone: '9123456786', pickup: 'Siwan', drop: 'Patna Airport', date: tomorrow, time: '05:00', cabType: 'Sedan', vehicleNo: 'MH-12-AB-1234', driver: 'd1', driverName: 'Ramesh Kumar', distance: '170 km', estimatedFare: 2200, finalFare: 2200, status: 'pending', paymentStatus: 'pending', paymentMethod: null, source: 'phone', createdAt: today, tripType: 'one-way', passengers: 1 },
  { _id: 'b6', customer: 'c3', customerName: 'Rajesh Singh', customerPhone: '9123456782', pickup: 'Gopalganj', drop: 'Siwan', date: yesterday, time: '10:00', cabType: 'SUV', vehicleNo: 'MH-12-OP-0123', driver: 'd7', driverName: 'Manoj Tiwari', distance: '40 km', estimatedFare: 920, finalFare: 920, status: 'completed', paymentStatus: 'paid', paymentMethod: 'cash', source: 'website', createdAt: twoDaysAgo, tripType: 'one-way', passengers: 5 },
  { _id: 'b7', customer: 'c1', customerName: 'Amit Sharma', customerPhone: '9123456780', pickup: 'Siwan', drop: 'Gorakhpur', date: yesterday, time: '07:00', cabType: 'Sedan', vehicleNo: 'MH-12-CD-5678', driver: 'd2', driverName: 'Suresh Yadav', distance: '145 km', estimatedFare: 1950, finalFare: 1950, status: 'completed', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', createdAt: twoDaysAgo, tripType: 'one-way', passengers: 2 },
  { _id: 'b8', customer: 'c8', customerName: 'Ankit Rai', customerPhone: '9123456787', pickup: 'Siwan', drop: 'Patna', date: dayAfterTomorrow, time: '11:00', cabType: 'SUV', vehicleNo: 'MH-12-GH-3456', driver: null, driverName: null, distance: '170 km', estimatedFare: 3100, finalFare: 3100, status: 'pending', paymentStatus: 'pending', paymentMethod: null, source: 'website', createdAt: today, tripType: 'round-trip', passengers: 6 },
  { _id: 'b9', customer: 'c2', customerName: 'Priya Gupta', customerPhone: '9123456781', pickup: 'Patna Airport', drop: 'Siwan', date: dayAfterTomorrow, time: '15:00', cabType: 'Premium', vehicleNo: 'MH-12-IJ-7890', driver: 'd4', driverName: 'Vikram Patel', distance: '170 km', estimatedFare: 3800, finalFare: 3800, status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', createdAt: yesterday, tripType: 'one-way', passengers: 2 },
  { _id: 'b10', customer: 'c4', customerName: 'Neha Kumari', customerPhone: '9123456783', pickup: 'Siwan', drop: 'Chapra', date: today, time: '16:30', cabType: 'Sedan', vehicleNo: 'MH-12-MN-6789', driver: 'd6', driverName: 'Prakash Jha', distance: '65 km', estimatedFare: 1050, finalFare: 1050, status: 'cancelled', paymentStatus: 'refunded', paymentMethod: 'online', source: 'website', createdAt: twoDaysAgo, tripType: 'one-way', passengers: 1 },
];

export const payments = [
  { _id: 'p1', booking: 'b1', customerName: 'Amit Sharma', amount: 2200, method: 'online', status: 'completed', transactionId: 'TXN-2026-001', invoiceNumber: 'INV-001', paidAt: yesterday, createdAt: yesterday },
  { _id: 'p2', booking: 'b2', customerName: 'Priya Gupta', amount: 2900, method: 'cash', status: 'completed', transactionId: null, invoiceNumber: 'INV-002', paidAt: today, createdAt: yesterday },
  { _id: 'p3', booking: 'b4', customerName: 'Vikash Pandey', amount: 1050, method: 'online', status: 'completed', transactionId: 'TXN-2026-003', invoiceNumber: 'INV-003', paidAt: yesterday, createdAt: yesterday },
  { _id: 'p4', booking: 'b6', customerName: 'Rajesh Singh', amount: 920, method: 'cash', status: 'completed', transactionId: null, invoiceNumber: 'INV-004', paidAt: yesterday, createdAt: twoDaysAgo },
  { _id: 'p5', booking: 'b7', customerName: 'Amit Sharma', amount: 1950, method: 'online', status: 'completed', transactionId: 'TXN-2026-005', invoiceNumber: 'INV-005', paidAt: yesterday, createdAt: twoDaysAgo },
  { _id: 'p6', booking: 'b9', customerName: 'Priya Gupta', amount: 3800, method: 'online', status: 'completed', transactionId: 'TXN-2026-006', invoiceNumber: 'INV-006', paidAt: today, createdAt: yesterday },
  { _id: 'p7', booking: 'b10', customerName: 'Neha Kumari', amount: 1050, method: 'online', status: 'refunded', transactionId: 'TXN-2026-007', invoiceNumber: 'INV-007', paidAt: null, createdAt: twoDaysAgo },
];

export const testimonials = [
  { _id: 't1', name: 'Rahul Verma', rating: 5, text: 'Excellent service! Booked a cab from Siwan to Patna Airport at 4 AM. Driver arrived on time, car was clean, and the ride was smooth. Highly recommend for airport transfers.', location: 'Siwan', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', date: '2026-07-15' },
  { _id: 't2', name: 'Anjali Singh', rating: 5, text: 'We booked an SUV for a family trip to Gorakhpur. The vehicle was spacious and comfortable for all 5 of us. Driver was polite and knew the route well. Will book again!', location: 'Gorakhpur', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', date: '2026-07-22' },
  { _id: 't3', name: 'Mohammad Asif', rating: 4, text: 'Good cab service for local travel in Siwan. The sedan was well-maintained and the fare was transparent. Only suggestion: the app could show real-time tracking.', location: 'Patna', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', date: '2026-08-01' },
  { _id: 't4', name: 'Pooja Kumari', rating: 5, text: 'Booked a round trip Siwan → Chapra → Siwan for a wedding. The premium car was spotless and the driver was very courteous. Transparent pricing with no hidden charges.', location: 'Chapra', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', date: '2026-08-05' },
  { _id: 't5', name: 'Sanjay Mishra', rating: 4, text: 'Regular user for my Patna-Siwan commute. Cars are always on time, drivers are verified and professional. The online payment option is very convenient.', location: 'Siwan', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', date: '2026-08-10' },
  { _id: 't6', name: 'Kavita Devi', rating: 5, text: 'Used Tempo Traveller for a group of 10 people. Everyone was comfortable throughout the journey. Great value for money. The booking process was simple and quick.', location: 'Muzaffarpur', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80', date: '2026-08-12' },
];

export const galleryImages = [
  { _id: 'g1', url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80', title: 'Our Premium Sedan Fleet', category: 'fleet' },
  { _id: 'g2', url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80', title: 'SUV for Outstation Trips', category: 'fleet' },
  { _id: 'g3', url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', title: 'Luxury Premium Cab', category: 'fleet' },
  { _id: 'g4', url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80', title: 'Group Travel Solutions', category: 'fleet' },
  { _id: 'g5', url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80', title: 'Airport Transfer Service', category: 'service' },
  { _id: 'g6', url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80', title: 'Professional Drivers', category: 'service' },
  { _id: 'g7', url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80', title: 'Comfortable Interiors', category: 'interior' },
  { _id: 'g8', url: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80', title: 'Safe & Verified Rides', category: 'service' },
];

export const contactInfo = {
  phone: '+91 98765 43210',
  altPhone: '+91 91234 56789',
  email: 'booking@yourcabco.com',
  supportEmail: 'support@yourcabco.com',
  address: 'Near Railway Station, Siwan, Bihar - 841226',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57426.46272748547!2d84.3!3d26.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993550e2a3b4b5b%3A0x1234567890abcdef!2sSiwan%2C%20Bihar!5e0!3m2!1sen!2sin!4v1234567890',
  workingHours: '24/7 Available',
  socialMedia: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#',
  },
  aboutText: 'Your Cab Company is the most trusted cab booking service in Siwan and surrounding regions. We provide safe, comfortable, and affordable cab services for local travel, airport transfers, and outstation trips across Bihar and Eastern UP. With verified drivers, well-maintained vehicles, and transparent pricing, we ensure every journey is a pleasant experience.',
};

export const services = [
  { _id: 's1', name: 'Local Cab', icon: 'local', description: ' hourly or full-day cab service within the city', price: 'From ₹12/km' },
  { _id: 's2', name: 'Airport Transfer', icon: 'airport', description: 'Reliable pickup and drop to Patna Airport', price: 'From ₹2,200' },
  { _id: 's3', name: 'Outstation Trip', icon: 'outstation', description: 'One-way or round-trip cabs to any city', price: 'From ₹12/km' },
  { _id: 's4', name: 'One-Way Cab', icon: 'oneway', description: 'Pay only for a one-side journey', price: 'From ₹12/km' },
  { _id: 's5', name: 'Round Trip', icon: 'roundtrip', description: 'Book cabs for return journeys with waiting', price: 'From ₹11/km' },
  { _id: 's6', name: 'Corporate Travel', icon: 'corporate', description: 'Dedicated cabs for business and corporate needs', price: 'Custom Pricing' },
  { _id: 's7', name: 'Wedding/Event', icon: 'wedding', description: 'Premium cars for special occasions', price: 'From ₹5,000' },
  { _id: 's8', name: '24/7 Booking', icon: 'booking', description: 'Book anytime via phone or website', price: 'Always Available' },
];

export const offices = [
  { _id: 'o1', name: 'Siwan Main Office', address: 'Near Railway Station, Siwan, Bihar - 841226', phone: '+91 98765 43210', email: 'siwan@yourcabco.com', workingHours: '24/7', isActive: true },
  { _id: 'o2', name: 'Patna Branch', address: 'Boring Road, Patna, Bihar - 800001', phone: '+91 98765 43211', email: 'patna@yourcabco.com', workingHours: '6 AM - 10 PM', isActive: true },
  { _id: 'o3', name: 'Gorakhpur Office', address: 'Gorakhpur, Uttar Pradesh - 273001', phone: '+91 98765 43212', email: 'gorakhpur@yourcabco.com', workingHours: '7 AM - 9 PM', isActive: true },
];

export const servicesAdmin = [
  { _id: 'sa1', name: 'Siwan → Patna Airport', route: 'Siwan to Patna Airport', distance: '170 km', basePrice: 2200, estimatedTime: '3.5 hrs', isActive: true, category: 'Airport Transfer' },
  { _id: 'sa2', name: 'Siwan → Gorakhpur', route: 'Siwan to Gorakhpur', distance: '145 km', basePrice: 1950, estimatedTime: '3 hrs', isActive: true, category: 'Outstation' },
  { _id: 'sa3', name: 'Siwan → Chapra', route: 'Siwan to Chapra', distance: '65 km', basePrice: 1050, estimatedTime: '1.5 hrs', isActive: true, category: 'Outstation' },
  { _id: 'sa4', name: 'Patna → Siwan', route: 'Patna to Siwan', distance: '170 km', basePrice: 2200, estimatedTime: '3.5 hrs', isActive: true, category: 'Outstation' },
  { _id: 'sa5', name: 'Airport Pickup (Patna)', route: 'Patna Airport to Siwan', distance: '170 km', basePrice: 2200, estimatedTime: '3.5 hrs', isActive: true, category: 'Airport Transfer' },
  { _id: 'sa6', name: 'Local Hourly (Siwan)', route: 'Within Siwan City', distance: 'Up to 30 km', basePrice: 400, estimatedTime: '3 hrs', isActive: true, category: 'Local' },
  { _id: 'sa7', name: 'Siwan → Muzaffarpur', route: 'Siwan to Muzaffarpur', distance: '110 km', basePrice: 1600, estimatedTime: '2.5 hrs', isActive: true, category: 'Outstation' },
  { _id: 'sa8', name: 'Siwan → Patna (Round Trip)', route: 'Siwan → Patna → Siwan', distance: '340 km', basePrice: 4000, estimatedTime: '7 hrs', isActive: true, category: 'Round Trip' },
];

export const galleryAdmin = [
  { _id: 'ga1', url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80', title: 'Sedan Fleet', category: 'Fleet' },
  { _id: 'ga2', url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80', title: 'SUV Collection', category: 'Fleet' },
  { _id: 'ga3', url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', title: 'Premium Cars', category: 'Fleet' },
  { _id: 'ga4', url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80', title: 'Tempo Traveller', category: 'Fleet' },
  { _id: 'ga5', url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80', title: 'Airport Transfer', category: 'Service' },
  { _id: 'ga6', url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80', title: 'Professional Service', category: 'Service' },
  { _id: 'ga7', url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80', title: 'Comfortable Rides', category: 'Interior' },
  { _id: 'ga8', url: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80', title: 'Safe Travel', category: 'Service' },
];

export const mockSettings = {
  companyName: 'Your Cab Company',
  tagline: 'Reliable Rides. Every Time.',
  phone: '+91 98765 43210',
  email: 'booking@yourcabco.com',
  address: 'Near Railway Station, Siwan, Bihar - 841226',
  gstNumber: '10AABCU9603R1ZM',
  currency: 'INR',
  baseFarePerKm: 12,
  minimumFare: 250,
  cancellationFee: 200,
  waitingCharge: 2,
  nightChargeMultiplier: 1.5,
  nightChargeFrom: '22:00',
  nightChargeTill: '06:00',
  taxRate: 5,
  bookingAdvancePercentage: 10,
};

export const mockAdminUsers = [
  { _id: 'au1', name: 'Admin Owner', email: 'admin@yourcabco.com', role: 'owner', phone: '9876543210', isActive: true, lastLogin: '2026-08-17T08:00:00', createdAt: '2024-01-01' },
  { _id: 'au2', name: 'Manager Ram', email: 'ram@yourcabco.com', role: 'manager', phone: '9876543211', isActive: true, lastLogin: '2026-08-16T14:30:00', createdAt: '2024-03-15' },
  { _id: 'au3', name: 'Operator Shyam', email: 'shyam@yourcabco.com', role: 'operator', phone: '9876543212', isActive: true, lastLogin: '2026-08-17T07:00:00', createdAt: '2025-01-10' },
  { _id: 'au4', name: 'Support Agent', email: 'support@yourcabco.com', role: 'support', phone: '9876543213', isActive: false, lastLogin: '2026-07-01T10:00:00', createdAt: '2025-06-20' },
];

export const mockAuditLogs = [
  { _id: 'al1', user: 'Admin Owner', action: 'Login', details: 'Successful login', timestamp: '2026-08-17T08:00:00' },
  { _id: 'al2', user: 'Operator Shyam', action: 'Booking Created', details: 'Booking b3 for Neha Kumari', timestamp: '2026-08-17T07:45:00' },
  { _id: 'al3', user: 'Manager Ram', action: 'Driver Assigned', details: 'Ramesh Kumar assigned to booking b1', timestamp: '2026-08-16T18:30:00' },
  { _id: 'al4', user: 'Admin Owner', action: 'Vehicle Updated', details: 'MH-12-GH-3456 marked for maintenance', timestamp: '2026-08-16T12:00:00' },
  { _id: 'al5', user: 'Operator Shyam', action: 'Payment Recorded', details: '₹2,200 cash payment for booking b2', timestamp: '2026-08-15T16:00:00' },
];

export const popularRoutes = [
  { from: 'Siwan', to: 'Patna Airport', distance: '170 km', time: '3.5 hrs', price: 2200 },
  { from: 'Siwan', to: 'Gorakhpur', distance: '145 km', time: '3 hrs', price: 1950 },
  { from: 'Siwan', to: 'Chapra', distance: '65 km', time: '1.5 hrs', price: 1050 },
  { from: 'Patna', to: 'Siwan', distance: '170 km', time: '3.5 hrs', price: 2200 },
  { from: 'Siwan', to: 'Muzaffarpur', distance: '110 km', time: '2.5 hrs', price: 1600 },
  { from: 'Patna', to: 'Gorakhpur', distance: '250 km', time: '5 hrs', price: 3500 },
];

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=1920&q=80',
    title: 'Your Trusted Cab Partner',
    subtitle: 'Safe, comfortable, and affordable rides across Bihar & Eastern UP',
  },
  {
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1920&q=80',
    title: 'Outstation Travel Made Easy',
    subtitle: 'Book sedans, SUVs, or premium cars for any destination',
  },
  {
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80',
    title: 'Airport Transfers on Time',
    subtitle: 'Never miss a flight with our punctual airport cab service',
  },
];
