import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  HiStar, 
  HiSun, 
  HiGlobeAlt, 
  HiHeart,
  HiSparkles,
  HiShieldCheck,
  HiClock,
  HiUserGroup,
  HiArrowNarrowRight
} from 'react-icons/hi';

const usps = [
  { 
    title: 'Verified Drivers', 
    icon: HiStar, 
    desc: 'All our drivers are background-verified, trained and professionally licensed',
    color: 'from-amber-400 to-orange-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500',
    stat: '100%',
    statLabel: 'Verified'
  },
  { 
    title: 'Clean & Comfortable', 
    icon: HiSun, 
    desc: 'Well-maintained, sanitized vehicles for a pleasant journey every time',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-500',
    stat: '50+',
    statLabel: 'Cabs Available'
  },
  { 
    title: 'Transparent Pricing', 
    icon: HiGlobeAlt, 
    desc: 'No hidden charges. Know your fare before you ride with upfront pricing',
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    stat: '0%',
    statLabel: 'Hidden Fees'
  },
  { 
    title: 'Always Available', 
    icon: HiHeart, 
    desc: '24/7 customer support and round-the-clock booking via app, phone or website',
    color: 'from-rose-400 to-pink-500',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-500',
    stat: '24/7',
    statLabel: 'Support'
  },
];

// Enhanced Background Decorations
const BackgroundDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div 
      className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl"
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.6, 0.3]
      }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div 
      className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
      animate={{ 
        scale: [1, 1.3, 1],
        opacity: [0.2, 0.5, 0.2]
      }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    />
    <motion.div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl"
      animate={{ 
        scale: [1, 1.1, 1],
        opacity: [0.1, 0.3, 0.1]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />
    
    {/* Floating geometric shapes */}
    {[...Array(8)].map((_, i) => {
      const shapes = ['rounded-full', 'rounded-lg', 'rotate-45 rounded-lg', 'rounded-full'];
      const colors = ['bg-gold/10', 'bg-blue-500/10', 'bg-purple-500/10', 'bg-emerald-500/10'];
      const size = Math.random() * 20 + 10;
      
      return (
        <motion.div
          key={i}
          className={`absolute ${shapes[i % shapes.length]} ${colors[i % colors.length]}`}
          style={{
            width: size,
            height: size,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      );
    })}
  </div>
);

export default function USP() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.8, rotateX: 20 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 120,
        mass: 0.8,
      },
    },
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-sand/5 via-white to-gold/5">
      <BackgroundDecorations />

      <div ref={ref} className="relative max-w-6xl mx-auto">
        {/* Header with animated badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-gold/20 to-amber-500/20 backdrop-blur-md rounded-full border border-gold/30 shadow-lg mb-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <HiSparkles className="text-gold text-sm" />
            </motion.div>
            <span className="text-xs font-medium text-gold-dark tracking-[0.2em] uppercase">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-olive mb-4"
          >
            <span className="bg-gradient-to-r from-olive via-gold to-olive bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
              Why Choose Us
            </span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '100px' } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full mx-auto mb-4"
          >
            <motion.div
              className="h-full w-1/2 bg-gold mx-auto"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
          >
            We make every journey safe, comfortable and affordable with our professional cab services
          </motion.p>
        </motion.div>

        {/* USP Cards Grid - Uniform Size */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {usps.map((usp, i) => {
            const Icon = usp.icon;
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={usp.title}
                variants={itemVariants}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative h-full"
              >
                {/* Fixed height card with flex column */}
                <div
                  className={`relative h-full flex flex-col p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-gray-100/50 shadow-xl hover:shadow-2xl transition-all duration-500 ${
                    isHovered ? 'scale-105 -translate-y-3 shadow-2xl' : ''
                  }`}
                  style={{
                    minHeight: '380px',
                  }}
                >
                  {/* Animated Background gradient glow */}
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${usp.color}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 0.15 : 0 }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Top decorative animated line */}
                  <motion.div
                    className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 rounded-full bg-gradient-to-r ${usp.color}`}
                    initial={{ width: '3rem' }}
                    animate={{ 
                      width: isHovered ? '80%' : '3rem',
                    }}
                    transition={{ duration: 0.4, type: "spring" }}
                  />

                  {/* Icon Container with 3D effect */}
                  <motion.div
                    className={`relative w-20 h-20 mx-auto rounded-2xl ${usp.bgColor} flex items-center justify-center transition-all duration-300`}
                    animate={{
                      scale: isHovered ? 1.15 : 1,
                      rotateY: isHovered ? 180 : 0,
                      rotateX: isHovered ? 10 : 0,
                    }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 150 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front of icon */}
                    <div className="absolute inset-0 rounded-2xl flex items-center justify-center backface-hidden">
                      <Icon className={`text-3xl ${usp.iconColor} transition-all duration-300`} />
                    </div>
                    
                    {/* Back of icon (shows on hover) */}
                    <div className="absolute inset-0 rounded-2xl flex items-center justify-center bg-gradient-to-br from-gold to-amber-400 backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
                      <HiArrowNarrowRight className="text-white text-2xl" />
                    </div>

                    {/* Ripple effect */}
                    {isHovered && (
                      <motion.div
                        initial={{ scale: 1, opacity: 0.4 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl border-2 border-gold/40"
                      />
                    )}
                  </motion.div>

                  {/* Content - Flex grow to fill space */}
                  <div className="flex-1 flex flex-col mt-6 text-center">
                    <h3 className="font-heading text-xl font-bold text-olive mb-2 group-hover:text-gold-dark transition-colors duration-300">
                      {usp.title}
                    </h3>
                    
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">
                      {usp.desc}
                    </p>

                    {/* Stats/Highlights with animated border */}
                    <motion.div 
                      className="mt-4 pt-4 border-t border-gray-100/50"
                      animate={{
                        borderColor: isHovered ? 'rgba(255,215,0,0.3)' : 'rgba(229,231,235,0.5)',
                      }}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <motion.span
                          className={`text-2xl font-bold bg-gradient-to-r ${usp.color} bg-clip-text text-transparent`}
                          animate={{
                            scale: isHovered ? 1.1 : 1,
                          }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          {usp.stat}
                        </motion.span>
                        <span className="text-xs text-gray-400 font-light tracking-wider uppercase">
                          {usp.statLabel}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Animated gradient overlay on hover */}
                  <motion.div
                    className={`absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-br ${usp.color}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 0.05 : 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                {/* Glowing border with animation */}
                <motion.div
                  className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${usp.color} -z-10`}
                  animate={{
                    opacity: isHovered ? 0.4 : 0,
                    scale: isHovered ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* Shadow glow */}
                <motion.div
                  className={`absolute -inset-2 rounded-2xl bg-gradient-to-r ${usp.color} -z-20 blur-2xl`}
                  animate={{
                    opacity: isHovered ? 0.2 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trust Indicators with staggered animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {[
            { icon: HiShieldCheck, label: 'Safe & Secure', color: 'text-emerald-500' },
            { icon: HiClock, label: 'On-Time Pickup', color: 'text-blue-500' },
            { icon: HiUserGroup, label: 'Expert Drivers', color: 'text-purple-500' },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-sm text-gray-500"
              whileHover={{ 
                scale: 1.1,
                transition: { type: "spring", stiffness: 300 }
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3,
                  delay: i * 0.5,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
              >
                <item.icon className={`${item.color} text-lg`} />
              </motion.div>
              <span className="font-medium">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decorative divider with dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center gap-3"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-gold/40"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Add shimmer animation to CSS */}
      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}