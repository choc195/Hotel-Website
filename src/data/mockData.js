const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];
const threeDaysAgo = new Date(Date.now() - 259200000).toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const dayAfterTomorrow = new Date(Date.now() + 172800000).toISOString().split('T')[0];
const threeDaysLater = new Date(Date.now() + 259200000).toISOString().split('T')[0];
const lastWeek = new Date(Date.now() - 604800000).toISOString().split('T')[0];
const fiveDaysAgo = new Date(Date.now() - 432000000).toISOString().split('T')[0];
const tenDaysAgo = new Date(Date.now() - 864000000).toISOString().split('T')[0];

export const cabCategories = [
  {
    _id: 'cat1',
    name: 'Deluxe Room',
    description: 'Elegant accommodation with modern amenities and a relaxing atmosphere',
    basePrice: 2499,
    maxGuests: 2,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    amenities: ['AC', 'Free WiFi', 'TV', 'Room Service', 'King Bed'],
    isActive: true,
    bedType: 'King',
    size: 280,
    totalRooms: 10,
  },
  {
    _id: 'cat2',
    name: 'Premium Room',
    description: 'Spacious rooms with premium furnishings and city views',
    basePrice: 3499,
    maxGuests: 2,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    amenities: ['AC', 'Free WiFi', 'TV', 'Mini Bar', 'Balcony', 'Room Service'],
    isActive: true,
    bedType: 'King',
    size: 350,
    totalRooms: 8,
  },
  {
    _id: 'cat3',
    name: 'Executive Room',
    description: 'Business-ready rooms with workspace and executive lounge access',
    basePrice: 4999,
    maxGuests: 2,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    amenities: ['AC', 'Free WiFi', 'TV', 'Mini Bar', 'Balcony', 'Room Service', 'Spa Bath'],
    isActive: true,
    bedType: 'King',
    size: 420,
    totalRooms: 6,
  },
  {
    _id: 'cat4',
    name: 'Family Suite',
    description: 'Spacious suites designed for families with separate living area',
    basePrice: 6999,
    maxGuests: 4,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    amenities: ['AC', 'Free WiFi', 'TV', 'Mini Bar', 'Kitchen', 'Room Service', 'Balcony', 'Spa'],
    isActive: true,
    bedType: 'Twin + King',
    size: 650,
    totalRooms: 4,
  },
];

export const hotelRooms = [
  { _id: 'r1', roomNumber: '101', category: 'cat1', categoryName: 'Deluxe Room', floor: 1, status: 'occupied', guest: 'g1', guestName: 'Amit Sharma', checkIn: twoDaysAgo, checkOut: tomorrow, pricePerNight: 2499, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80', lastCleaned: twoDaysAgo, notes: 'Late checkout requested' },
  { _id: 'r2', roomNumber: '102', category: 'cat1', categoryName: 'Deluxe Room', floor: 1, status: 'available', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 2499, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80', lastCleaned: yesterday, notes: '' },
  { _id: 'r3', roomNumber: '103', category: 'cat1', categoryName: 'Deluxe Room', floor: 1, status: 'cleaning', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 2499, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80', lastCleaned: today, notes: 'Deep cleaning in progress' },
  { _id: 'r4', roomNumber: '201', category: 'cat2', categoryName: 'Premium Room', floor: 2, status: 'occupied', guest: 'g2', guestName: 'Priya Gupta', checkIn: yesterday, checkOut: dayAfterTomorrow, pricePerNight: 3499, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80', lastCleaned: twoDaysAgo, notes: 'Anniversary celebration - room decorated' },
  { _id: 'r5', roomNumber: '202', category: 'cat2', categoryName: 'Premium Room', floor: 2, status: 'reserved', guest: null, guestName: 'Neha Kumari', checkIn: tomorrow, checkOut: threeDaysLater, pricePerNight: 3499, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80', lastCleaned: yesterday, notes: 'Extra pillows requested' },
  { _id: 'r6', roomNumber: '203', category: 'cat2', categoryName: 'Premium Room', floor: 2, status: 'available', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 3499, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80', lastCleaned: today, notes: '' },
  { _id: 'r7', roomNumber: '301', category: 'cat3', categoryName: 'Executive Room', floor: 3, status: 'occupied', guest: 'g4', guestName: 'Vikash Pandey', checkIn: today, checkOut: dayAfterTomorrow, pricePerNight: 4999, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80', lastCleaned: today, notes: 'Business guest - iron & steamer needed' },
  { _id: 'r8', roomNumber: '302', category: 'cat3', categoryName: 'Executive Room', floor: 3, status: 'maintenance', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 4999, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80', lastCleaned: threeDaysAgo, notes: 'AC unit under repair' },
  { _id: 'r9', roomNumber: '303', category: 'cat3', categoryName: 'Executive Room', floor: 3, status: 'available', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 4999, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80', lastCleaned: today, notes: '' },
  { _id: 'r10', roomNumber: '401', category: 'cat4', categoryName: 'Family Suite', floor: 4, status: 'occupied', guest: 'g3', guestName: 'Rajesh Singh', checkIn: threeDaysAgo, checkOut: tomorrow, pricePerNight: 6999, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80', lastCleaned: yesterday, notes: 'Family with 2 children - extra bed added' },
  { _id: 'r11', roomNumber: '402', category: 'cat4', categoryName: 'Family Suite', floor: 4, status: 'reserved', guest: null, guestName: 'Mohammad Irfan', checkIn: today, checkOut: dayAfterTomorrow, pricePerNight: 6999, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80', lastCleaned: yesterday, notes: 'VIP guest - welcome basket in room' },
  { _id: 'r12', roomNumber: '403', category: 'cat4', categoryName: 'Family Suite', floor: 4, status: 'available', guest: null, guestName: null, checkIn: null, checkOut: null, pricePerNight: 6999, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80', lastCleaned: today, notes: '' },
];

export const reservations = [
  { _id: 'res1', guest: 'g1', guestName: 'Amit Sharma', guestPhone: '9123456780', room: 'r1', roomNumber: '101', roomType: 'Deluxe Room', checkIn: twoDaysAgo, checkOut: tomorrow, nights: 2, adults: 2, children: 0, totalAmount: 4998, paidAmount: 4998, status: 'checked-in', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', specialRequests: '', createdAt: threeDaysAgo },
  { _id: 'res2', guest: 'g2', guestName: 'Priya Gupta', guestPhone: '9123456781', room: 'r4', roomNumber: '201', roomType: 'Premium Room', checkIn: yesterday, checkOut: dayAfterTomorrow, nights: 2, adults: 2, children: 0, totalAmount: 6998, paidAmount: 6998, status: 'checked-in', paymentStatus: 'paid', paymentMethod: 'online', source: 'booking.com', specialRequests: 'Anniversary decoration needed', createdAt: threeDaysAgo },
  { _id: 'res3', guest: 'g3', guestName: 'Rajesh Singh', guestPhone: '9123456782', room: 'r10', roomNumber: '401', roomType: 'Family Suite', checkIn: threeDaysAgo, checkOut: tomorrow, nights: 3, adults: 2, children: 2, totalAmount: 20997, paidAmount: 15000, status: 'checked-in', paymentStatus: 'partial', paymentMethod: 'online', source: 'website', specialRequests: 'Extra bed for kids, early check-in', createdAt: lastWeek },
  { _id: 'res4', guest: 'g4', guestName: 'Vikash Pandey', guestPhone: '9123456784', room: 'r7', roomNumber: '301', roomType: 'Executive Room', checkIn: today, checkOut: dayAfterTomorrow, nights: 2, adults: 1, children: 0, totalAmount: 9998, paidAmount: 9998, status: 'checked-in', paymentStatus: 'paid', paymentMethod: 'online', source: 'phone', specialRequests: 'Conference room booking for tomorrow', createdAt: yesterday },
  { _id: 'res5', guest: 'g5', guestName: 'Sunita Devi', guestPhone: '9123456785', room: 'r5', roomNumber: '202', roomType: 'Premium Room', checkIn: tomorrow, checkOut: threeDaysLater, nights: 2, adults: 2, children: 1, totalAmount: 6998, paidAmount: 3499, status: 'confirmed', paymentStatus: 'partial', paymentMethod: 'cash', source: 'walk-in', specialRequests: 'Baby cot required', createdAt: yesterday },
  { _id: 'res6', guest: 'g6', guestName: 'Mohammad Irfan', guestPhone: '9123456786', room: 'r11', roomNumber: '402', roomType: 'Family Suite', checkIn: today, checkOut: dayAfterTomorrow, nights: 2, adults: 3, children: 1, totalAmount: 13998, paidAmount: 13998, status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', specialRequests: 'Welcome basket, connecting rooms preferred', createdAt: twoDaysAgo },
  { _id: 'res7', guest: 'g7', guestName: 'Ankit Rai', guestPhone: '9123456787', room: 'r2', roomNumber: '102', roomType: 'Deluxe Room', checkIn: today, checkOut: tomorrow, nights: 1, adults: 2, children: 0, totalAmount: 2499, paidAmount: 0, status: 'pending', paymentStatus: 'pending', paymentMethod: null, source: 'website', specialRequests: '', createdAt: today },
  { _id: 'res8', guest: 'g8', guestName: 'Kavita Devi', guestPhone: '9123456788', room: 'r9', roomNumber: '303', roomType: 'Executive Room', checkIn: today, checkOut: dayAfterTomorrow, nights: 2, adults: 2, children: 0, totalAmount: 9998, paidAmount: 9998, status: 'checked-in', paymentStatus: 'paid', paymentMethod: 'online', source: 'booking.com', specialRequests: 'Airport pickup needed', createdAt: twoDaysAgo },
  { _id: 'res9', guest: 'g1', guestName: 'Amit Sharma', guestPhone: '9123456780', room: 'r6', roomNumber: '203', roomType: 'Premium Room', checkIn: lastWeek, checkOut: fiveDaysAgo, nights: 2, adults: 2, children: 0, totalAmount: 6998, paidAmount: 6998, status: 'checked-out', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', specialRequests: '', createdAt: tenDaysAgo },
  { _id: 'res10', guest: 'g2', guestName: 'Priya Gupta', guestPhone: '9123456781', room: 'r3', roomNumber: '103', roomType: 'Deluxe Room', checkIn: threeDaysAgo, checkOut: yesterday, nights: 2, adults: 1, children: 0, totalAmount: 4998, paidAmount: 4998, status: 'checked-out', paymentStatus: 'paid', paymentMethod: 'cash', source: 'phone', specialRequests: '', createdAt: lastWeek },
  { _id: 'res11', guest: 'g4', guestName: 'Vikash Pandey', guestPhone: '9123456784', room: 'r8', roomNumber: '302', roomType: 'Executive Room', checkIn: lastWeek, checkOut: threeDaysAgo, nights: 3, adults: 1, children: 0, totalAmount: 14997, paidAmount: 14997, status: 'checked-out', paymentStatus: 'paid', paymentMethod: 'online', source: 'website', specialRequests: '', createdAt: tenDaysAgo },
  { _id: 'res12', guest: 'g7', guestName: 'Ankit Rai', guestPhone: '9123456787', room: 'r2', roomNumber: '102', roomType: 'Deluxe Room', checkIn: twoDaysAgo, checkOut: yesterday, nights: 1, adults: 2, children: 0, totalAmount: 2499, paidAmount: 2499, status: 'cancelled', paymentStatus: 'refunded', paymentMethod: 'online', source: 'website', specialRequests: '', createdAt: threeDaysAgo },
];

export const guests = [
  { _id: 'g1', name: 'Amit Sharma', phone: '9123456780', email: 'amit.sharma@gmail.com', totalStays: 5, totalSpent: 18500, lastStay: '2026-08-15', joinDate: '2025-01-15', address: 'Station Road, Siwan', idType: 'aadhaar', idNumber: '1234-5678-9012', loyaltyPoints: 500, nationality: 'Indian' },
  { _id: 'g2', name: 'Priya Gupta', phone: '9123456781', email: 'priya.gupta@yahoo.com', totalStays: 8, totalSpent: 32400, lastStay: '2026-08-16', joinDate: '2024-06-20', address: 'Maharajganj, Siwan', idType: 'aadhaar', idNumber: '2345-6789-0123', loyaltyPoints: 820, nationality: 'Indian' },
  { _id: 'g3', name: 'Rajesh Singh', phone: '9123456782', email: 'rajesh.singh@gmail.com', totalStays: 3, totalSpent: 25200, lastStay: '2026-08-17', joinDate: '2025-11-10', address: 'Gopalganj, Bihar', idType: 'aadhaar', idNumber: '3456-7890-1234', loyaltyPoints: 350, nationality: 'Indian' },
  { _id: 'g4', name: 'Vikash Pandey', phone: '9123456784', email: 'vikash.p@gmail.com', totalStays: 7, totalSpent: 42800, lastStay: '2026-08-17', joinDate: '2025-04-22', address: 'Darauli, Siwan', idType: 'passport', idNumber: 'A1234567', loyaltyPoints: 720, nationality: 'Indian' },
  { _id: 'g5', name: 'Sunita Devi', phone: '9123456785', email: 'sunita.devi@gmail.com', totalStays: 1, totalSpent: 0, lastStay: null, joinDate: '2026-08-16', address: 'Lakshimpur, Siwan', idType: 'aadhaar', idNumber: '4567-8901-2345', loyaltyPoints: 0, nationality: 'Indian' },
  { _id: 'g6', name: 'Mohammad Irfan', phone: '9123456786', email: 'irfan.m@gmail.com', totalStays: 11, totalSpent: 68500, lastStay: '2026-08-17', joinDate: '2024-09-12', address: 'Hussainganj, Siwan', idType: 'aadhaar', idNumber: '5678-9012-3456', loyaltyPoints: 1250, nationality: 'Indian' },
  { _id: 'g7', name: 'Ankit Rai', phone: '9123456787', email: 'ankit.rai@gmail.com', totalStays: 4, totalSpent: 12800, lastStay: '2026-08-16', joinDate: '2025-08-05', address: 'Ratanpur, Chapra', idType: 'driving-license', idNumber: 'BR07-2021-0098765', loyaltyPoints: 280, nationality: 'Indian' },
  { _id: 'g8', name: 'Kavita Devi', phone: '9123456788', email: 'kavita.devi@outlook.com', totalStays: 6, totalSpent: 35600, lastStay: '2026-08-17', joinDate: '2024-03-05', address: 'Bhagwanpur, Siwan', idType: 'aadhaar', idNumber: '6789-0123-4567', loyaltyPoints: 640, nationality: 'Indian' },
];

export const payments = [
  { _id: 'p1', reservation: 'res1', guestName: 'Amit Sharma', amount: 4998, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-001', invoiceNumber: 'INV-2026-001', paidAt: threeDaysAgo, createdAt: threeDaysAgo },
  { _id: 'p2', reservation: 'res2', guestName: 'Priya Gupta', amount: 6998, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-002', invoiceNumber: 'INV-2026-002', paidAt: threeDaysAgo, createdAt: threeDaysAgo },
  { _id: 'p3', reservation: 'res3', guestName: 'Rajesh Singh', amount: 15000, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-003', invoiceNumber: 'INV-2026-003', paidAt: lastWeek, createdAt: lastWeek },
  { _id: 'p4', reservation: 'res5', guestName: 'Sunita Devi', amount: 3499, type: 'room', method: 'cash', status: 'completed', transactionId: null, invoiceNumber: 'INV-2026-004', paidAt: yesterday, createdAt: yesterday },
  { _id: 'p5', reservation: 'res6', guestName: 'Mohammad Irfan', amount: 13998, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-005', invoiceNumber: 'INV-2026-005', paidAt: twoDaysAgo, createdAt: twoDaysAgo },
  { _id: 'p6', reservation: 'res8', guestName: 'Kavita Devi', amount: 9998, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-006', invoiceNumber: 'INV-2026-006', paidAt: twoDaysAgo, createdAt: twoDaysAgo },
  { _id: 'p7', reservation: 'res10', guestName: 'Priya Gupta', amount: 4998, type: 'room', method: 'cash', status: 'completed', transactionId: null, invoiceNumber: 'INV-2026-007', paidAt: threeDaysAgo, createdAt: lastWeek },
  { _id: 'p8', reservation: 'res11', guestName: 'Vikash Pandey', amount: 14997, type: 'room', method: 'online', status: 'completed', transactionId: 'TXN-2026-008', invoiceNumber: 'INV-2026-008', paidAt: threeDaysAgo, createdAt: tenDaysAgo },
  { _id: 'p9', reservation: null, guestName: 'Amit Sharma', amount: 1850, type: 'restaurant', method: 'online', status: 'completed', transactionId: 'TXN-2026-009', invoiceNumber: 'INV-2026-009', paidAt: yesterday, createdAt: yesterday },
  { _id: 'p10', reservation: null, guestName: 'Priya Gupta', amount: 950, type: 'restaurant', method: 'cash', status: 'completed', transactionId: null, invoiceNumber: 'INV-2026-010', paidAt: today, createdAt: today },
  { _id: 'p11', reservation: null, guestName: 'Rajesh Singh', amount: 3500, type: 'banquet', method: 'online', status: 'completed', transactionId: 'TXN-2026-011', invoiceNumber: 'INV-2026-011', paidAt: twoDaysAgo, createdAt: twoDaysAgo },
  { _id: 'p12', reservation: 'res3', guestName: 'Rajesh Singh', amount: 5997, type: 'room', method: 'online', status: 'pending', transactionId: null, invoiceNumber: 'INV-2026-012', paidAt: null, createdAt: today },
];

export const restaurantOrders = [
  { _id: 'ro1', table: 't1', tableNumber: 'T1', items: [{ menuItem: 'mi1', name: 'Butter Chicken', quantity: 1, price: 450 }, { menuItem: 'mi5', name: 'Garlic Naan', quantity: 2, price: 60 }], guestName: 'Amit Sharma', reservation: 'res1', subtotal: 570, tax: 28.50, total: 598.50, status: 'served', paymentStatus: 'paid', orderType: 'dine-in', createdAt: yesterday },
  { _id: 'ro2', table: 't3', tableNumber: 'T3', items: [{ menuItem: 'mi2', name: 'Paneer Tikka', quantity: 1, price: 350 }, { menuItem: 'mi6', name: 'Jeera Rice', quantity: 1, price: 180 }, { menuItem: 'mi8', name: 'Masala Chai', quantity: 2, price: 40 }], guestName: 'Priya Gupta', reservation: 'res2', subtotal: 610, tax: 30.50, total: 640.50, status: 'completed', paymentStatus: 'paid', orderType: 'dine-in', createdAt: today },
  { _id: 'ro3', roomNumber: '401', table: null, tableNumber: null, items: [{ menuItem: 'mi3', name: 'Chicken Biryani', quantity: 2, price: 380 }, { menuItem: 'mi7', name: 'Raita', quantity: 1, price: 80 }], guestName: 'Rajesh Singh', reservation: 'res3', subtotal: 840, tax: 42, total: 882, status: 'preparing', paymentStatus: 'pending', orderType: 'room-service', createdAt: today },
  { _id: 'ro4', table: 't5', tableNumber: 'T5', items: [{ menuItem: 'mi4', name: 'Dal Makhani', quantity: 1, price: 280 }, { menuItem: 'mi5', name: 'Garlic Naan', quantity: 3, price: 60 }, { menuItem: 'mi10', name: 'Mango Lassi', quantity: 2, price: 90 }], guestName: 'Vikash Pandey', reservation: 'res4', subtotal: 540, tax: 27, total: 567, status: 'pending', paymentStatus: 'pending', orderType: 'dine-in', createdAt: today },
  { _id: 'ro5', table: 't7', tableNumber: 'T7', items: [{ menuItem: 'mi1', name: 'Butter Chicken', quantity: 1, price: 450 }, { menuItem: 'mi3', name: 'Chicken Biryani', quantity: 1, price: 380 }, { menuItem: 'mi9', name: 'Gulab Jamun', quantity: 2, price: 120 }], guestName: 'Mohammad Irfan', reservation: 'res6', subtotal: 1070, tax: 53.50, total: 1123.50, status: 'served', paymentStatus: 'paid', orderType: 'dine-in', createdAt: today },
  { _id: 'ro6', table: null, tableNumber: null, items: [{ menuItem: 'mi2', name: 'Paneer Tikka', quantity: 1, price: 350 }, { menuItem: 'mi4', name: 'Dal Makhani', quantity: 1, price: 280 }, { menuItem: 'mi5', name: 'Garlic Naan', quantity: 2, price: 60 }], guestName: 'Kavita Devi', reservation: 'res8', subtotal: 750, tax: 37.50, total: 787.50, status: 'preparing', paymentStatus: 'pending', orderType: 'room-service', createdAt: today },
  { _id: 'ro7', table: 't2', tableNumber: 'T2', items: [{ menuItem: 'mi8', name: 'Masala Chai', quantity: 4, price: 40 }, { menuItem: 'mi9', name: 'Gulab Jamun', quantity: 4, price: 120 }], guestName: null, reservation: null, subtotal: 640, tax: 32, total: 672, status: 'completed', paymentStatus: 'paid', orderType: 'dine-in', createdAt: yesterday },
  { _id: 'ro8', table: 't4', tableNumber: 'T4', items: [{ menuItem: 'mi1', name: 'Butter Chicken', quantity: 2, price: 450 }, { menuItem: 'mi6', name: 'Jeera Rice', quantity: 2, price: 180 }, { menuItem: 'mi10', name: 'Mango Lassi', quantity: 2, price: 90 }], guestName: 'Ankit Rai', reservation: null, subtotal: 1440, tax: 72, total: 1512, status: 'served', paymentStatus: 'paid', orderType: 'dine-in', createdAt: today },
  { _id: 'ro9', table: null, tableNumber: null, items: [{ menuItem: 'mi3', name: 'Chicken Biryani', quantity: 1, price: 380 }], guestName: 'Amit Sharma', reservation: 'res1', subtotal: 380, tax: 19, total: 399, status: 'completed', paymentStatus: 'paid', orderType: 'takeaway', createdAt: yesterday },
  { _id: 'ro10', table: 't6', tableNumber: 'T6', items: [{ menuItem: 'mi4', name: 'Dal Makhani', quantity: 1, price: 280 }, { menuItem: 'mi2', name: 'Paneer Tikka', quantity: 1, price: 350 }, { menuItem: 'mi7', name: 'Raita', quantity: 1, price: 80 }, { menuItem: 'mi5', name: 'Garlic Naan', quantity: 2, price: 60 }], guestName: null, reservation: null, subtotal: 830, tax: 41.50, total: 871.50, status: 'cancelled', paymentStatus: 'pending', orderType: 'dine-in', createdAt: today },
];

export const menuItems = [
  { _id: 'mi1', name: 'Butter Chicken', category: 'Main Course', price: 450, isVeg: false, isAvailable: true, description: 'Creamy tomato-based chicken curry with butter and spices', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', prepTime: '25 min', spiceLevel: 'medium' },
  { _id: 'mi2', name: 'Paneer Tikka', category: 'Starters', price: 350, isVeg: true, isAvailable: true, description: 'Marinated cottage cheese grilled in tandoor with bell peppers', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', prepTime: '20 min', spiceLevel: 'medium' },
  { _id: 'mi3', name: 'Chicken Biryani', category: 'Rice', price: 380, isVeg: false, isAvailable: true, description: 'Fragrant basmati rice layered with spiced chicken and saffron', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', prepTime: '30 min', spiceLevel: 'medium' },
  { _id: 'mi4', name: 'Dal Makhani', category: 'Main Course', price: 280, isVeg: true, isAvailable: true, description: 'Slow-cooked black lentils in rich creamy butter sauce', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', prepTime: '20 min', spiceLevel: 'mild' },
  { _id: 'mi5', name: 'Garlic Naan', category: 'Breads', price: 60, isVeg: true, isAvailable: true, description: 'Soft tandoor-baked bread with garlic and butter', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', prepTime: '10 min', spiceLevel: 'mild' },
  { _id: 'mi6', name: 'Jeera Rice', category: 'Rice', price: 180, isVeg: true, isAvailable: true, description: 'Fluffy basmati rice tempered with cumin seeds', image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&q=80', prepTime: '15 min', spiceLevel: 'mild' },
  { _id: 'mi7', name: 'Raita', category: 'Beverages', price: 80, isVeg: true, isAvailable: true, description: 'Cool yogurt with cucumber, onion and spices', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', prepTime: '5 min', spiceLevel: 'mild' },
  { _id: 'mi8', name: 'Masala Chai', category: 'Beverages', price: 40, isVeg: true, isAvailable: true, description: 'Traditional Indian spiced tea with ginger and cardamom', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80', prepTime: '8 min', spiceLevel: 'mild' },
  { _id: 'mi9', name: 'Gulab Jamun', category: 'Desserts', price: 120, isVeg: true, isAvailable: true, description: 'Soft milk dumplings soaked in rose-flavoured sugar syrup', image: 'https://images.unsplash.com/photo-1666190094763-b57b71f20a98?w=400&q=80', prepTime: '5 min', spiceLevel: 'none' },
  { _id: 'mi10', name: 'Mango Lassi', category: 'Beverages', price: 90, isVeg: true, isAvailable: true, description: 'Creamy yogurt drink blended with fresh mango pulp', image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80', prepTime: '5 min', spiceLevel: 'none' },
  { _id: 'mi11', name: 'Tandoori Chicken', category: 'Starters', price: 420, isVeg: false, isAvailable: true, description: 'Charcoal-grilled chicken marinated in yogurt and tandoori spices', image: 'https://images.unsplash.com/photo-1610057099143-f50584e02892?w=400&q=80', prepTime: '30 min', spiceLevel: 'hot' },
  { _id: 'mi12', name: 'Rasmalai', category: 'Desserts', price: 150, isVeg: true, isAvailable: true, description: 'Soft cottage cheese patties in saffron-flavoured milk', image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&q=80', prepTime: '5 min', spiceLevel: 'none' },
];

export const restaurantTables = [
  { _id: 't1', number: 'T1', capacity: 4, status: 'occupied', section: 'Indoor', currentOrder: 'ro1', guests: 2 },
  { _id: 't2', number: 'T2', capacity: 6, status: 'available', section: 'Indoor', currentOrder: null, guests: 0 },
  { _id: 't3', number: 'T3', capacity: 4, status: 'occupied', section: 'Outdoor', currentOrder: 'ro2', guests: 2 },
  { _id: 't4', number: 'T4', capacity: 8, status: 'occupied', section: 'Private', currentOrder: 'ro8', guests: 4 },
  { _id: 't5', number: 'T5', capacity: 4, status: 'reserved', section: 'Indoor', currentOrder: null, guests: 0 },
  { _id: 't6', number: 'T6', capacity: 6, status: 'cleaning', section: 'Outdoor', currentOrder: null, guests: 0 },
  { _id: 't7', number: 'T7', capacity: 2, status: 'occupied', section: 'Bar', currentOrder: 'ro5', guests: 2 },
  { _id: 't8', number: 'T8', capacity: 10, status: 'available', section: 'Private', currentOrder: null, guests: 0 },
];

export const housekeepingTasks = [
  { _id: 'hk1', room: 'r1', roomNumber: '101', type: 'daily-clean', status: 'pending', assignedTo: 's3', priority: 'medium', dueDate: today, completedAt: null, notes: 'Guest is currently out, clean between 2-4 PM' },
  { _id: 'hk2', room: 'r3', roomNumber: '103', type: 'checkout-clean', status: 'in-progress', assignedTo: 's4', priority: 'high', dueDate: today, completedAt: null, notes: 'Guest checked out at 11 AM, deep clean needed' },
  { _id: 'hk3', room: 'r4', roomNumber: '201', type: 'daily-clean', status: 'pending', assignedTo: 's3', priority: 'low', dueDate: today, completedAt: null, notes: 'Anniversary decor - be careful with decorations' },
  { _id: 'hk4', room: 'r6', roomNumber: '203', type: 'turnover', status: 'completed', assignedTo: 's4', priority: 'high', dueDate: today, completedAt: '10:30', notes: 'Room ready for next guest' },
  { _id: 'hk5', room: 'r8', roomNumber: '302', type: 'maintenance', status: 'in-progress', assignedTo: 's5', priority: 'urgent', dueDate: today, completedAt: null, notes: 'AC repair scheduled for 11 AM' },
  { _id: 'hk6', room: 'r10', roomNumber: '401', type: 'daily-clean', status: 'pending', assignedTo: 's3', priority: 'medium', dueDate: tomorrow, completedAt: null, notes: 'Family with kids - check for left items' },
  { _id: 'hk7', room: 'r2', roomNumber: '102', type: 'deep-clean', status: 'pending', assignedTo: 's4', priority: 'high', dueDate: tomorrow, completedAt: null, notes: 'Monthly deep cleaning scheduled' },
  { _id: 'hk8', room: 'r9', roomNumber: '303', type: 'daily-clean', status: 'pending', assignedTo: 's3', priority: 'medium', dueDate: today, completedAt: null, notes: 'VIP guest arriving - ensure premium quality' },
  { _id: 'hk9', room: 'r12', roomNumber: '403', type: 'turnover', status: 'completed', assignedTo: 's4', priority: 'high', dueDate: today, completedAt: '09:00', notes: 'Room cleaned and inspected' },
  { _id: 'hk10', room: null, roomNumber: null, type: 'deep-clean', status: 'deferred', assignedTo: 's5', priority: 'low', dueDate: yesterday, completedAt: null, notes: 'Lobby carpet cleaning postponed to next week' },
];

export const staffMembers = [
  { _id: 's1', name: 'Rajesh Kumar', role: 'Front Desk Manager', phone: '9876543210', email: 'rajesh@palminn.com', department: 'Front Desk', shift: 'morning', status: 'active', joinDate: '2024-01-15', salary: 30000, rating: 4.8 },
  { _id: 's2', name: 'Suresh Yadav', role: 'Restaurant Manager', phone: '9876543211', email: 'suresh@palminn.com', department: 'Restaurant', shift: 'morning', status: 'active', joinDate: '2024-03-10', salary: 28000, rating: 4.7 },
  { _id: 's3', name: 'Geeta Devi', role: 'Housekeeping Supervisor', phone: '9876543212', email: 'geeta@palminn.com', department: 'Housekeeping', shift: 'morning', status: 'active', joinDate: '2024-06-01', salary: 22000, rating: 4.6 },
  { _id: 's4', name: 'Ramesh Jha', role: 'Housekeeping Attendant', phone: '9876543213', email: 'ramesh.j@palminn.com', department: 'Housekeeping', shift: 'morning', status: 'active', joinDate: '2025-02-15', salary: 16000, rating: 4.4 },
  { _id: 's5', name: 'Vikram Singh', role: 'Maintenance Engineer', phone: '9876543214', email: 'vikram@palminn.com', department: 'Maintenance', shift: 'morning', status: 'active', joinDate: '2024-08-20', salary: 25000, rating: 4.5 },
  { _id: 's6', name: 'Pooja Kumari', role: 'Front Desk Executive', phone: '9876543215', email: 'pooja@palminn.com', department: 'Front Desk', shift: 'evening', status: 'active', joinDate: '2025-05-01', salary: 18000, rating: 4.3 },
  { _id: 's7', name: 'Ajay Mishra', role: 'Head Chef', phone: '9876543216', email: 'ajay.m@palminn.com', department: 'Kitchen', shift: 'morning', status: 'active', joinDate: '2024-01-20', salary: 35000, rating: 4.9 },
  { _id: 's8', name: 'Sanjay Patel', role: 'Night Manager', phone: '9876543217', email: 'sanjay@palminn.com', department: 'Management', shift: 'night', status: 'active', joinDate: '2024-11-10', salary: 26000, rating: 4.5 },
];

export const invoices = [
  { _id: 'inv1', invoiceNumber: 'INV-2026-001', reservation: 'res1', guestName: 'Amit Sharma', items: [{ description: 'Deluxe Room - 2 nights', amount: 4998 }], subtotal: 4998, tax: 249.90, total: 5247.90, status: 'paid', issuedDate: threeDaysAgo, dueDate: threeDaysAgo, paidDate: threeDaysAgo },
  { _id: 'inv2', invoiceNumber: 'INV-2026-002', reservation: 'res2', guestName: 'Priya Gupta', items: [{ description: 'Premium Room - 2 nights', amount: 6998 }], subtotal: 6998, tax: 349.90, total: 7347.90, status: 'paid', issuedDate: threeDaysAgo, dueDate: threeDaysAgo, paidDate: threeDaysAgo },
  { _id: 'inv3', invoiceNumber: 'INV-2026-003', reservation: 'res3', guestName: 'Rajesh Singh', items: [{ description: 'Family Suite - 3 nights', amount: 20997 }], subtotal: 20997, tax: 1049.85, total: 22046.85, status: 'sent', issuedDate: lastWeek, dueDate: today, paidDate: null },
  { _id: 'inv4', invoiceNumber: 'INV-2026-004', reservation: 'res4', guestName: 'Vikash Pandey', items: [{ description: 'Executive Room - 2 nights', amount: 9998 }], subtotal: 9998, tax: 499.90, total: 10497.90, status: 'paid', issuedDate: today, dueDate: today, paidDate: today },
  { _id: 'inv5', invoiceNumber: 'INV-2026-005', reservation: 'res6', guestName: 'Mohammad Irfan', items: [{ description: 'Family Suite - 2 nights', amount: 13998 }], subtotal: 13998, tax: 699.90, total: 14697.90, status: 'paid', issuedDate: twoDaysAgo, dueDate: twoDaysAgo, paidDate: twoDaysAgo },
  { _id: 'inv6', invoiceNumber: 'INV-2026-006', reservation: 'res8', guestName: 'Kavita Devi', items: [{ description: 'Executive Room - 2 nights', amount: 9998 }], subtotal: 9998, tax: 499.90, total: 10497.90, status: 'paid', issuedDate: twoDaysAgo, dueDate: twoDaysAgo, paidDate: twoDaysAgo },
  { _id: 'inv7', invoiceNumber: 'INV-2026-007', reservation: 'res5', guestName: 'Sunita Devi', items: [{ description: 'Premium Room - 2 nights', amount: 6998 }], subtotal: 6998, tax: 349.90, total: 7347.90, status: 'draft', issuedDate: today, dueDate: tomorrow, paidDate: null },
  { _id: 'inv8', invoiceNumber: 'INV-2026-008', reservation: 'res12', guestName: 'Ankit Rai', items: [{ description: 'Deluxe Room - 1 night', amount: 2499 }], subtotal: 2499, tax: 124.95, total: 2623.95, status: 'cancelled', issuedDate: threeDaysAgo, dueDate: twoDaysAgo, paidDate: null },
];

export const galleryAdmin = [
  { _id: 'ga1', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', title: 'Hotel Exterior', category: 'Hotel' },
  { _id: 'ga2', url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', title: 'Grand Lobby', category: 'Hotel' },
  { _id: 'ga3', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80', title: 'Deluxe Room', category: 'Rooms' },
  { _id: 'ga4', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', title: 'Premium Room', category: 'Rooms' },
  { _id: 'ga5', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', title: 'Fine Dining Restaurant', category: 'Restaurant' },
  { _id: 'ga6', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', title: 'Chef\'s Special Cuisine', category: 'Restaurant' },
  { _id: 'ga7', url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80', title: 'Banquet Hall', category: 'Events' },
  { _id: 'ga8', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', title: 'Hotel Pool & Spa', category: 'Amenities' },
  { _id: 'ga9', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', title: 'Executive Room Interior', category: 'Rooms' },
  { _id: 'ga10', url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80', title: 'Family Suite', category: 'Rooms' },
];

export const mockSettings = {
  companyName: 'Palm Inn Resort & Restaurant',
  tagline: 'Comfort Meets Culinary Excellence',
  phone: '+91 98765 43210',
  email: 'reservations@palminn.com',
  address: 'Station Road, Siwan, Bihar - 841226',
  gstNumber: '10AABCU9603R1ZM',
  currency: 'INR',
  taxRate: 5,
  checkInTime: '14:00',
  checkOutTime: '11:00',
  earlyCheckInFee: 500,
  lateCheckOutFee: 500,
  cancellationHours: 24,
  cancellationFeePercentage: 10,
  restaurantMarkup: 0,
  maxOccupancy: 4,
};

export const mockAdminUsers = [
  { _id: 'au1', name: 'Admin Owner', email: 'admin@palminn.com', role: 'owner', phone: '9876543210', isActive: true, lastLogin: '2026-08-17T08:00:00', createdAt: '2024-01-01' },
  { _id: 'au2', name: 'Rajesh Kumar', email: 'rajesh@palminn.com', role: 'manager', phone: '9876543211', isActive: true, lastLogin: '2026-08-16T14:30:00', createdAt: '2024-03-15' },
  { _id: 'au3', name: 'Pooja Kumari', email: 'pooja@palminn.com', role: 'operator', phone: '9876543215', isActive: true, lastLogin: '2026-08-17T07:00:00', createdAt: '2025-05-01' },
  { _id: 'au4', name: 'Sanjay Patel', email: 'sanjay@palminn.com', role: 'support', phone: '9876543217', isActive: true, lastLogin: '2026-08-16T23:00:00', createdAt: '2024-11-10' },
];

export const mockAuditLogs = [
  { _id: 'al1', user: 'Admin Owner', action: 'Login', details: 'Successful login', timestamp: '2026-08-17T08:00:00' },
  { _id: 'al2', user: 'Pooja Kumari', action: 'Reservation Created', details: 'Reservation res7 for Ankit Rai - Room 102', timestamp: '2026-08-17T07:45:00' },
  { _id: 'al3', user: 'Rajesh Kumar', action: 'Room Status Updated', details: 'Room 302 marked for maintenance - AC repair', timestamp: '2026-08-16T18:30:00' },
  { _id: 'al4', user: 'Admin Owner', action: 'Staff Updated', details: 'Sanjay Patel profile updated - Night Manager', timestamp: '2026-08-16T12:00:00' },
  { _id: 'al5', user: 'Pooja Kumari', action: 'Payment Recorded', details: '₹3,499 cash payment for reservation res5', timestamp: '2026-08-15T16:00:00' },
  { _id: 'al6', user: 'Rajesh Kumar', action: 'Check-in Completed', details: 'Guest Vikash Pandey checked into Room 301', timestamp: '2026-08-17T13:15:00' },
  { _id: 'al7', user: 'Admin Owner', action: 'Menu Item Updated', details: 'Butter Chicken price updated to ₹450', timestamp: '2026-08-14T10:00:00' },
  { _id: 'al8', user: 'Sanjay Patel', action: 'Night Audit', details: 'Daily night audit completed - 3 rooms pending checkout', timestamp: '2026-08-17T02:00:00' },
];

export const testimonials = [
  { _id: 't1', name: 'Rahul Sharma', rating: 5, text: 'Beautiful rooms, excellent food and very courteous staff. We had a wonderful experience celebrating our anniversary here. The deluxe room was spotless and the restaurant served amazing food.', location: 'Patna', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', date: '2026-07-15' },
  { _id: 't2', name: 'Priya Singh', rating: 5, text: 'Excellent hospitality and a very comfortable stay. The restaurant food was also amazing. We stayed for three nights and every meal was freshly prepared and delicious. Highly recommended!', location: 'Gorakhpur', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', date: '2026-07-22' },
  { _id: 't3', name: 'Mohammad Asif', rating: 4, text: 'Great hotel for family gatherings. We booked the banquet hall for a birthday party and everything was perfectly arranged. The staff was very cooperative and the food was excellent.', location: 'Siwan', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', date: '2026-08-01' },
  { _id: 't4', name: 'Pooja Kumari', rating: 5, text: 'Stayed in the premium room for a weekend getaway. The room was luxurious, the bed was extremely comfortable and the view from the balcony was beautiful. Will definitely visit again!', location: 'Chapra', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', date: '2026-08-05' },
  { _id: 't5', name: 'Sanjay Mishra', rating: 4, text: 'Regular visitor for business trips. The executive rooms are well-equipped with a workspace and the restaurant serves a variety of cuisines. Always a pleasant experience.', location: 'Patna', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', date: '2026-08-10' },
  { _id: 't6', name: 'Kavita Devi', rating: 5, text: 'Booked the family suite for a family vacation. The kids loved the spacious rooms and the restaurant had something for everyone. The staff made us feel right at home.', location: 'Muzaffarpur', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80', date: '2026-08-12' },
];

export const galleryImages = [
  { _id: 'g1', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', title: 'Hotel Exterior', category: 'hotel' },
  { _id: 'g2', url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', title: 'Grand Lobby', category: 'hotel' },
  { _id: 'g3', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80', title: 'Deluxe Room', category: 'rooms' },
  { _id: 'g4', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', title: 'Premium Room', category: 'rooms' },
  { _id: 'g5', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', title: 'Fine Dining Restaurant', category: 'restaurant' },
  { _id: 'g6', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', title: 'Chef\'s Special Cuisine', category: 'food' },
  { _id: 'g7', url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80', title: 'Banquet Hall', category: 'events' },
  { _id: 'g8', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', title: 'Hotel Amenities', category: 'hotel' },
];

export const contactInfo = {
  phone: '+91 98765 43210',
  altPhone: '+91 91234 56789',
  email: 'reservations@palminn.com',
  supportEmail: 'info@palminn.com',
  address: 'Station Road, Siwan, Bihar - 841226',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57426.46272748547!2d84.3!3d26.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993550e2a3b4b5b%3A0x1234567890abcdef!2sSiwan%2C%20Bihar!5e0!3m2!1sen!2sin!4v1234567890',
  workingHours: '24/7 Available',
  socialMedia: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#',
  },
  aboutText: 'Palm Inn Resort & Restaurant is a premier hospitality destination in Siwan, Bihar. We offer comfortable stays, exceptional dining experiences and beautiful event venues. Whether you are travelling for business, celebrating a special occasion or enjoying a family getaway, we provide warm hospitality and memorable experiences.',
};

export const services = [
  { _id: 's1', name: 'Comfortable Rooms', icon: 'local', description: 'Elegant and comfortable rooms designed for a relaxing stay', price: 'From ₹2,499/Night' },
  { _id: 's2', name: 'Fine Dining', icon: 'airport', description: 'Delicious cuisine prepared with fresh ingredients and authentic flavours', price: 'All Cuisines' },
  { _id: 's3', name: 'Banquet & Events', icon: 'outstation', description: 'Beautiful venue for weddings, parties, meetings and celebrations', price: 'Custom Packages' },
  { _id: 's4', name: 'Room Service', icon: 'oneway', description: 'Convenient in-room dining and guest assistance around the clock', price: '24/7 Available' },
  { _id: 's5', name: 'Family Dining', icon: 'roundtrip', description: 'A comfortable restaurant experience for families and groups', price: 'Family Packages' },
  { _id: 's6', name: 'Travel Assistance', icon: 'corporate', description: 'Helpful travel and local transportation assistance for guests', price: 'Complimentary' },
  { _id: 's7', name: 'Event Planning', icon: 'wedding', description: 'Professional event coordination for weddings and corporate events', price: 'Custom Pricing' },
  { _id: 's8', name: '24/7 Guest Support', icon: 'booking', description: 'Round-the-clock front desk and guest assistance', price: 'Always Available' },
];

export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80',
    title: 'Your Trusted Hospitality Partner',
    subtitle: 'Comfortable stays, exceptional dining and warm hospitality',
  },
  {
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80',
    title: 'Experience Premium Dining',
    subtitle: 'Authentic Indian cuisine and international flavours await you',
  },
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920&q=80',
    title: 'Perfect Venue for Every Occasion',
    subtitle: 'Beautiful banquet halls for weddings, parties and celebrations',
  },
];
