import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiShieldCheck, HiSparkles, HiGlobeAlt, HiUserGroup } from 'react-icons/hi';

const features = [
  { icon: HiShieldCheck, title: 'Verified Drivers', desc: 'Thoroughly checked and trained professional drivers' },
  { icon: HiSparkles, title: 'Premium Cars', desc: 'Well-maintained fleet of clean and comfortable vehicles' },
  { icon: HiGlobeAlt, title: 'Wide Coverage', desc: 'Local, airport and outstation services across the city' },
  { icon: HiUserGroup, title: '24/7 Availability', desc: 'Round-the-clock booking support and customer care' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 px-4 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-pattern-leaves opacity-30" />
      <div ref={ref} className="max-w-7xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold font-semibold text-sm tracking-[0.2em] uppercase">About Us</span>
            <h2 className="section-title mt-2">
              Your Trusted <span className="text-gold">Cab Partner</span>
            </h2>
            <div className="w-20 h-1 bg-gold rounded-full mb-6" />
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              We are a professional cab booking service dedicated to providing safe, comfortable 
              and reliable transportation. Whether it's a local commute, airport transfer or 
              an outstation journey, our fleet of well-maintained vehicles and trained drivers 
              ensure a smooth ride every time.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              With years of experience in the transportation industry, we have built a reputation 
              for punctuality, professionalism and affordability. From daily commutes to long-distance 
              trips, we cater to all your travel needs with care and precision.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-sand/30 dark:bg-gray-800 rounded-xl">
                <p className="font-heading text-3xl font-bold text-gold">2020</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Established</p>
              </div>
              <div className="text-center p-4 bg-sand/30 dark:bg-gray-800 rounded-xl">
                <p className="font-heading text-3xl font-bold text-gold">10K+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Happy Riders</p>
              </div>
              <div className="text-center p-4 bg-sand/30 dark:bg-gray-800 rounded-xl">
                <p className="font-heading text-3xl font-bold text-gold">50+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Cabs Available</p>
              </div>
              <div className="text-center p-4 bg-sand/30 dark:bg-gray-800 rounded-xl">
                <p className="font-heading text-3xl font-bold text-gold">4.9</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Customer Rating</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1449965408869-ebd3fee76575?w=800&q=80" alt="Our Fleet" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 max-w-[200px]">
              <p className="font-heading text-gold text-xl font-bold">4.9 ★</p>
              <p className="text-xs text-gray-500">Trusted by Thousands</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon className="text-gold text-lg" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{f.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{f.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
