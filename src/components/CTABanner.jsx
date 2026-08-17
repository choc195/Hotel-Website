import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function CTABanner({ onBookNow }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-olive via-olive-dark to-teal" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-ebd3fee76575?w=1920&q=80')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-pattern-leaves opacity-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative max-w-4xl mx-auto text-center text-white"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-sm font-light tracking-wider uppercase mb-6"
        >
          Limited Time Offer
        </motion.span>
        
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          Ready for a <span className="text-gold">Comfortable</span> Ride?
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          Book your cab today and enjoy first-ride discounts, premium vehicles 
          and professional drivers for all your local and outstation travel needs.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBookNow}
          className="px-10 py-4 bg-gold text-white font-bold rounded-full shadow-2xl hover:bg-gold-dark transition-all text-lg"
        >
          Book Your Ride Now
        </motion.button>
        <p className="text-white/50 text-sm mt-4">Limited time offer · Book directly for best rates</p>
      </motion.div>
    </section>
  );
}
