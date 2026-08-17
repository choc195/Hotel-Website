import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiHome, HiGlobe, HiClipboard, HiSun, HiStar, HiHeart, HiEmojiHappy, HiWifi } from 'react-icons/hi';

const amenities = [
  { icon: HiHome, title: 'Comfortable Rooms', desc: 'Elegant rooms designed for a relaxing stay' },
  { icon: HiGlobe, title: 'Fine Dining', desc: 'Authentic Indian and international cuisine' },
  { icon: HiClipboard, title: 'Banquet & Events', desc: 'Beautiful venues for weddings and celebrations' },
  { icon: HiSun, title: 'Room Service', desc: 'In-room dining and guest assistance 24/7' },
  { icon: HiStar, title: 'Family Dining', desc: 'Restaurant experience for families and groups' },
  { icon: HiHeart, title: 'Travel Assistance', desc: 'Local transportation help for hotel guests' },
  { icon: HiEmojiHappy, title: 'Event Planning', desc: 'Professional coordination for special events' },
  { icon: HiWifi, title: '24/7 Guest Support', desc: 'Front desk and assistance around the clock' },
];

export default function AmenitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="amenities" className="py-24 px-4 bg-gradient-to-b from-white to-sand/20 dark:from-gray-900 dark:to-gray-800">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm tracking-[0.2em] uppercase">Our Services</span>
          <h2 className="section-title">Experience Excellence</h2>
          <div className="w-20 h-1 bg-gold rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Premium hospitality services designed for your comfort, dining and convenience
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all border border-gray-50 dark:border-gray-700"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-gold/10 to-gold/5 rounded-2xl flex items-center justify-center group-hover:from-gold/20 group-hover:to-gold/10 transition-all mb-4">
                  <Icon className="text-2xl text-gold" />
                </div>
                <h3 className="font-heading text-lg font-bold text-olive dark:text-gold mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
