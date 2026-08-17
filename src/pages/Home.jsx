import { useState, useEffect } from 'react';
import CursorTrail from '../components/CursorTrail';
import ParticlesBackground from '../components/ParticlesBackground';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import USP from '../components/USP';
import AmenitiesSection from '../components/AmenitiesSection';
import GallerySection from '../components/GallerySection';
import RoomGallery from '../components/RoomGallery';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import CTABanner from '../components/CTABanner';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { HiCalendar } from 'react-icons/hi';
import BookingModal from '../components/BookingModal';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState('');

  const openBooking = (roomId) => {
    setSelectedRoomId(roomId || '');
    setBookingOpen(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ParticlesBackground />
      <CursorTrail />
      <Navbar />
      <Hero onBookNow={() => openBooking()} />
      <AboutSection />
      <USP />
      <AmenitiesSection />
      <GallerySection />
      <RoomGallery onBookRoom={openBooking} />
      <CTABanner onBookNow={() => openBooking()} />
      <TestimonialsCarousel />
      <Contact />
      <Footer />
      <button
        onClick={() => setBookingOpen(true)}
        className="fixed bottom-10 right-6 z-40 bg-gold text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gold-dark transition-all hover:scale-105 flex items-center gap-2"
      >
        <HiCalendar className="text-lg" />
        Book a Ride
      </button>
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} defaultRoom={selectedRoomId} />
    </>
  );
}
