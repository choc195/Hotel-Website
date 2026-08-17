import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  HiChevronLeft, 
  HiChevronRight, 
  HiX, 
  HiPhotograph, 
  HiStar,
  HiUserGroup,
  HiWifi,
  HiHeart,
  HiCalendar,
  HiHome,
  HiSun,
  HiGlobe,
  HiCube,
  HiClipboard,
  HiEmojiHappy
} from 'react-icons/hi';
import { cabCategories } from '../data/mockData';

const amenityIcons = {
  'WiFi': HiWifi,
  'Free WiFi': HiWifi,
  'AC': HiSun,
  'TV': HiHome,
  'Balcony': HiSun,
  'Mini Bar': HiCube,
  'Pool': HiGlobe,
  'Swimming Pool': HiGlobe,
  'Spa': HiEmojiHappy,
  'Parking': HiHome,
  'Free Parking': HiHome,
  'Breakfast': HiClipboard,
  'Room Service': HiClipboard,
  'King Bed': HiStar,
  'Beach View': HiSun,
  'Kitchen': HiCube,
  'Spa Bath': HiEmojiHappy,
  'Music System': HiHome,
  'Phone Charger': HiCube,
  'Water Bottle': HiClipboard,
  'Extra Legroom': HiHome,
  'Premium Music': HiHome,
  'Leather Seats': HiHome,
  'Pushback Seats': HiHome,
  'Curtains': HiSun,
};

const getAmenityIcon = (amenity) => {
  const Icon = amenityIcons[amenity];
  return Icon || HiStar;
};

const fallbackImages = [
  { url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?w=800&q=80', caption: 'Sedan Cab' },
  { url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80', caption: 'Compact Ride' },
  { url: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80', caption: 'City Commute' },
];

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  if (!images?.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white z-10 p-2 rounded-full bg-black/30 backdrop-blur-sm"
      >
        <HiX size={28} />
      </motion.button>

      {images.length > 1 && (
        <>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 md:left-8 text-white/70 hover:text-white p-3 rounded-full bg-black/30 backdrop-blur-sm"
          >
            <HiChevronLeft size={36} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 md:right-8 text-white/70 hover:text-white p-3 rounded-full bg-black/30 backdrop-blur-sm"
          >
            <HiChevronRight size={36} />
          </motion.button>
        </>
      )}

      <motion.img
        key={currentIndex}
        initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        exit={{ scale: 0.8, opacity: 0, rotateY: -90 }}
        transition={{ type: "spring", damping: 20 }}
        src={images[currentIndex]?.url}
        alt={images[currentIndex]?.caption || ''}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      {images[currentIndex]?.caption && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-20 text-white/90 text-sm bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full"
        >
          {images[currentIndex].caption}
        </motion.p>
      )}

      <div className="absolute bottom-8 text-white/50 text-sm font-light tracking-wider">
        {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? 'bg-gold w-6' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function CategoryCard({ cat, index, isInView, onBookCab, openLightbox }) {
  const images = cat._images || fallbackImages;
  const cover = images[0];
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * (index % 3) }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 dark:bg-gray-900 dark:shadow-gray-800/50"
    >
      <div
        className="relative h-64 overflow-hidden cursor-pointer"
        onClick={() => images.length > 0 && openLightbox(images, 0)}
      >
        {cover ? (
          <>
            <motion.img
              src={cat.image || cover.url}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
                <span className="text-white font-medium flex items-center gap-2">
                  <HiPhotograph className="text-gold" />
                  View Gallery
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-300">
            <HiPhotograph size={60} />
          </div>
        )}

        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <HiPhotograph className="text-gold" />
          {images.length} photo{images.length > 1 ? 's' : ''}
        </div>

        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg dark:bg-gray-800/95">
          <span className="text-gold font-bold text-lg">₹{cat.baseFare}</span>
          <span className="text-gray-400 text-xs font-light"> /trip</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading text-xl font-bold text-olive group-hover:text-gold transition-colors dark:text-cream">
            {cat.name}
          </h3>
          <div className="flex items-center gap-1 text-gold">
            <HiStar className="fill-current" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">4.8</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-3 leading-relaxed dark:text-gray-400">
          {cat.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {cat.amenities?.slice(0, 4).map((amenity) => {
            const Icon = getAmenityIcon(amenity);
            return (
              <span 
                key={amenity} 
                className="flex items-center gap-1 text-xs bg-sand/50 text-gray-600 px-2.5 py-1.5 rounded-full dark:bg-gray-800 dark:text-gray-300"
              >
                <Icon className="text-gold text-[10px]" />
                {amenity}
              </span>
            );
          })}
          {cat.amenities?.length > 4 && (
            <span className="text-xs text-gray-400 px-2 py-1.5">
              +{cat.amenities.length - 4} more
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onBookCab?.(cat._id)}
            className="flex-1 py-3 bg-gradient-to-r from-gold to-amber-500 text-white font-semibold rounded-xl shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all flex items-center justify-center gap-2"
          >
            <HiCalendar />
            Book Now
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className="px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <HiHeart className={`text-xl ${isLiked ? 'text-rose-500 fill-current' : 'text-gray-400'}`} />
          </motion.button>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gold/10 to-transparent rounded-bl-full" />
    </motion.div>
  );
}

export default function RoomGallery({ onBookCab }) {
  const [lightbox, setLightbox] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = cabCategories.filter(c => c.isActive !== false).map(cat => ({
    ...cat,
    _images: [
      { url: cat.image, caption: `${cat.name} Cab` },
      { url: `https://images.unsplash.com/photo-${cat._id === 'cat1' ? '1503376780353-7e6692767b70' : cat._id === 'cat2' ? '1533473359331-0135ef1b58bf' : cat._id === 'cat3' ? '1544636331-e26879cd4d9b' : '1469854523086-cc02fe5d8800'}?w=800&q=80`, caption: `${cat.name} Interior` },
      { url: `https://images.unsplash.com/photo-${cat._id === 'cat1' ? '1494976388531-d1058494cdd8' : cat._id === 'cat2' ? '1502877338535-766e1452684a' : cat._id === 'cat3' ? '1519641471654-76ce0107ad1b' : '1570125909232-eb263c188f7e'}?w=800&q=80`, caption: `${cat.name} on Road` },
    ],
  }));

  const openLightbox = (images, index) => {
    setLightbox(images);
    setLightboxIndex(index);
  };

  return (
    <section id="fleet" className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-sand/10 via-white to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full border border-gold/20 mb-4"
          >
            <HiStar className="text-gold text-sm" />
              <span className="text-xs font-medium text-gold-dark tracking-wider uppercase">
              Our Fleet
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-olive mb-4 dark:text-cream"
          >
            <span className="bg-gradient-to-r from-olive to-gold bg-clip-text text-transparent">
              Choose Your Ride
            </span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-gold to-amber-400 rounded-full mx-auto mb-4"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto dark:text-gray-400"
          >
            Choose from our range of comfortable and well-maintained vehicles for your journey
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat._id}
              cat={cat}
              index={i}
              isInView={isInView}
              onBookCab={onBookCab}
              openLightbox={openLightbox}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Vehicle Types', value: '4' },
            { label: 'Customer Rating', value: '4.8' },
            { label: 'Happy Riders', value: '10K+' },
            { label: 'Cities Covered', value: '15' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="text-center p-4 rounded-2xl bg-white shadow-md border border-gray-50 dark:bg-gray-900 dark:border-gray-800"
            >
              <div className="text-2xl font-bold text-gold">{stat.value}</div>
              <div className="text-xs text-gray-400 font-light tracking-wider uppercase mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {lightbox && (
            <Lightbox
              images={lightbox}
              currentIndex={lightboxIndex}
              onClose={() => setLightbox(null)}
              onPrev={() => setLightboxIndex((i) => (i - 1 + lightbox.length) % lightbox.length)}
              onNext={() => setLightboxIndex((i) => (i + 1) % lightbox.length)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
