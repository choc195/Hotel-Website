import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi';
import { contactInfo } from '../data/mockData';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-sand/20 to-white dark:from-gray-900 dark:to-gray-950">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center font-heading text-3xl md:text-4xl text-olive dark:text-cream mb-4"
        >
          Contact Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-500 dark:text-gray-400 mb-12"
        >
          We're here to assist with reservations, events and guest enquiries
        </motion.p>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0"><HiPhone className="text-gold text-xl" /></div>
              <div><p className="font-medium text-gray-800 dark:text-gray-200">Phone</p><p className="text-gray-500 dark:text-gray-400">{contactInfo.phone}</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0"><HiMail className="text-gold text-xl" /></div>
              <div><p className="font-medium text-gray-800 dark:text-gray-200">Email</p><p className="text-gray-500 dark:text-gray-400">{contactInfo.email}</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0"><HiLocationMarker className="text-gold text-xl" /></div>
              <div><p className="font-medium text-gray-800 dark:text-gray-200">Address</p><p className="text-gray-500 dark:text-gray-400">{contactInfo.address}</p></div>
            </div>
            {contactInfo.aboutText && (
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <h4 className="font-heading text-lg text-olive dark:text-cream mb-2">About Us</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{contactInfo.aboutText}</p>
              </div>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-80 rounded-xl overflow-hidden shadow-md"
          >
            <iframe
              title="Location"
              src={contactInfo.mapEmbedUrl}
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
