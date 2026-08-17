import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80',
    title: 'Palm Inn Resort',
    subtitle: 'Stay · Dine · Experience Excellence',
    gradient: 'from-amber-500/20 to-rose-500/20',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80',
    title: 'Fine Dining',
    subtitle: 'Authentic Flavours, Unforgettable Meals',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920&q=80',
    title: 'Banquet & Events',
    subtitle: 'Beautiful Venues for Your Special Moments',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
];

// Enhanced Floating Particles
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 25 + 15,
    delay: Math.random() * 10,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, 80, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
            rotate: [0, p.rotation, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Animated Sparkle Effect
const SparkleEffect = () => {
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 4 + 2,
    delay: Math.random() * 2,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute bg-gold rounded-full"
          style={{
            width: s.size,
            height: s.size,
            left: `${s.x}%`,
            top: `${s.y}%`,
            filter: 'blur(1px)',
          }}
          animate={{
            scale: [0, 2, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default function Hero({ onBookNow }) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll with pause on hover
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section 
      id="hero" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Images with Ken Burns + Zoom Effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.2, opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="absolute inset-0"
        >
          {/* Image with Parallax Zoom */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].url})` }}
            animate={{ scale: [1, 1.05] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Dynamic Gradient Overlay - Enhanced */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slides[current].gradient} backdrop-blur-[2px]`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
          
          {/* Vignette Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.4)_100%)]" />
          
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />
        </motion.div>
      </AnimatePresence>

      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Sparkle Effect */}
      <SparkleEffect />

      {/* Decorative Orb Elements - Enhanced */}
      <motion.div 
        className="absolute top-20 right-20 w-72 h-72 bg-gold/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
        className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto"
      >
        {/* Small Label - Enhanced */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          className="inline-block mb-6 px-8 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg"
        >
          <span className="text-sm font-light tracking-[0.3em] uppercase text-white/90">
            ✦ Stay. Dine. Experience Excellence ✦
          </span>
        </motion.div>

        {/* Main Title with Stagger Animation */}
        <motion.h1
          className="font-heading text-5xl md:text-8xl font-bold mb-4 drop-shadow-2xl"
        >
          {slides[current].title.split(' ').map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 + 0.3,
                type: "spring",
                stiffness: 150
              }}
              className="inline-block mx-1 md:mx-2"
            >
              <span className="bg-gradient-to-r from-white via-gold to-white bg-clip-text text-transparent">
                {word}
              </span>
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle with Fade Animation */}
        <motion.p
          key={`sub-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl md:text-3xl font-light tracking-[0.3em] uppercase text-white/80"
        >
          {slides[current].subtitle}
        </motion.p>

        {/* Decorative Line - Enhanced */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ duration: 1, delay: 0.8 }}
          className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-6"
        >
          <motion.div
            className="h-full w-1/3 bg-gold mx-auto"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        {/* CTA Buttons - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
          className="mt-10 flex gap-4 justify-center flex-wrap"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(255,215,0,0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={onBookNow}
            className="group relative px-10 py-4 bg-gold text-white font-semibold rounded-full shadow-2xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Book Your Stay
              <motion.svg 
                className="w-5 h-5"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gold to-amber-400"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>

          <motion.a
            whileHover={{ 
              scale: 1.05,
              borderColor: '#FFD700'
            }}
            whileTap={{ scale: 0.95 }}
            href="#amenities"
            className="group px-10 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all shadow-lg"
          >
            <span className="flex items-center gap-2">
              Explore Restaurant
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Navigation Arrows - Enhanced */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 hover:bg-black/50 hover:border-gold/50 transition-all group"
        aria-label="Previous slide"
      >
        <motion.svg 
          className="w-6 h-6 text-white group-hover:scale-110 group-hover:text-gold transition-all" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          whileHover={{ x: -3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </motion.svg>
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 hover:bg-black/50 hover:border-gold/50 transition-all group"
        aria-label="Next slide"
      >
        <motion.svg 
          className="w-6 h-6 text-white group-hover:scale-110 group-hover:text-gold transition-all" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          whileHover={{ x: 3 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </motion.svg>
      </motion.button>

      {/* Progress Dots with Labels - Enhanced */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="group relative flex items-center gap-2"
            aria-label={`Go to slide ${i + 1}`}
          >
            <motion.div
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === current 
                  ? 'bg-gold w-12 shadow-[0_0_20px_rgba(255,215,0,0.5)]' 
                  : 'bg-white/30 w-6 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
            />
            {i === current && (
              <motion.span
                layoutId="activeDot"
                className="absolute -bottom-6 text-xs text-white/60 font-light tracking-wider"
              >
                {slide.title.split(' ').slice(0, 2).join(' ')}
              </motion.span>
            )}
          </button>
        ))}
      </div>

      {/* Slide Counter - Enhanced */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-20 right-8 z-20 text-white/40 text-sm font-light tracking-wider hidden md:block"
      >
        <motion.span
          key={current}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {String(current + 1).padStart(2, '0')}
        </motion.span>
        <span className="mx-1">/</span>
        {String(slides.length).padStart(2, '0')}
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 text-white/30 hidden md:block"
      >
        <div className="w-[2px] h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto relative">
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 bg-gold"
            animate={{ y: ['0%', '100%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <motion.p 
          className="text-xs tracking-[0.2em] mt-2"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          SCROLL
        </motion.p>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 z-10 pointer-events-none">
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white/20" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white/20" />
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 z-10 pointer-events-none">
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/20" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/20" />
      </div>
    </section>
  );
}
