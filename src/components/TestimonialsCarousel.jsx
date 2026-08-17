import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiStar, HiChevronLeft, HiChevronRight, HiUser, HiEmojiHappy } from 'react-icons/hi';
import { testimonials } from '../data/mockData';

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const containerRef = useRef(null);
  const touchRef = useRef(null);
  const autoPlayTimeout = useRef(null);

  const items = testimonials || [];

  useEffect(() => {
    const onResize = () => {
      const width = window.innerWidth;
      if (width < 640) setItemsPerView(1);
      else if (width < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [current]);

  useEffect(() => {
    const maxIdx = Math.max(0, items.length - itemsPerView);
    const canScrollRight = current < maxIdx;
    
    if (autoPlay && !isDragging && items.length > itemsPerView) {
      autoPlayTimeout.current = setTimeout(() => {
        if (canScrollRight) {
          setCurrent(prev => Math.min(prev + 1, maxIdx));
        } else {
          setCurrent(0);
        }
      }, 5000);
    }
    return () => {
      if (autoPlayTimeout.current) {
        clearTimeout(autoPlayTimeout.current);
      }
    };
  }, [current, autoPlay, isDragging, items.length, itemsPerView]);

  const maxIndex = Math.max(0, items.length - itemsPerView);
  const canScrollLeft = current > 0;
  const canScrollRight = current < maxIndex;

  const next = () => {
    if (canScrollRight) {
      setCurrent(prev => Math.min(prev + 1, maxIndex));
    }
  };

  const prev = () => {
    if (canScrollLeft) {
      setCurrent(prev => Math.max(prev - 1, 0));
    }
  };

  const handleMouseDown = (e) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
    containerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.style.cursor = 'grab';
    }
  };

  const handleTouchStart = (e) => {
    if (!touchRef.current) return;
    setStartX(e.touches[0].pageX - touchRef.current.offsetLeft);
    setScrollLeft(touchRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!touchRef.current) return;
    const x = e.touches[0].pageX - touchRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    touchRef.current.scrollLeft = scrollLeft - walk;
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <HiEmojiHappy className="mx-auto text-4xl mb-4" />
        <p>No testimonials yet. Be the first to share your ride experience!</p>
      </div>
    );
  }

  return (
    <section 
      id="testimonials" 
      className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-white to-sand/20 dark:from-gray-950 dark:to-gray-900"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full border border-gold/20 mb-4">
            <HiEmojiHappy className="text-gold text-sm" />
            <span className="text-xs font-medium text-gold-dark tracking-wider uppercase">
              Testimonials
            </span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl font-bold text-olive mb-4 dark:text-cream">
            <span className="bg-gradient-to-r from-olive to-gold bg-clip-text text-transparent">
              What Our Riders Say
            </span>
          </h2>

          <div className="h-1 bg-gradient-to-r from-gold to-amber-400 rounded-full mx-auto mb-4 w-20" />

          <p className="text-gray-500 text-lg dark:text-gray-400">
            Real reviews from real passengers
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative overflow-x-auto scroll-smooth hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <motion.div
            ref={touchRef}
            animate={{ x: `${-current * (100 / itemsPerView)}%` }}
            transition={{ 
              type: 'spring', 
              damping: 30, 
              stiffness: 200,
              mass: 0.8
            }}
            className="flex touch-pan-y"
            style={{ cursor: 'grab' }}
          >
            {items.map((item, index) => (
              <div
                key={item._id || index}
                className="min-w-0 shrink-0 px-3"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 h-full shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-50 flex flex-col group hover:border-gold/30 dark:bg-gray-900 dark:border-gray-800"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-sand to-gold/20 flex-shrink-0 flex items-center justify-center">
                      {item.avatar ? (
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <HiUser className="text-2xl text-gray-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-heading font-bold text-olive group-hover:text-gold-dark transition-colors dark:text-cream">
                        {item.name}
                      </p>
                      <div className="flex gap-0.5 mt-0.5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <HiStar 
                            key={si} 
                            className={si < item.rating ? 'text-gold' : 'text-gray-200 dark:text-gray-700'} 
                            size={14} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 line-clamp-4 dark:text-gray-400">
                    "{item.text}"
                  </p>
                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(item.date).toLocaleDateString('en-IN', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {items.length > itemsPerView && (
          <>
            <button
              onClick={prev}
              disabled={!canScrollLeft}
              className="absolute -left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center text-gray-600 hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 active:scale-95 dark:bg-gray-800 dark:text-gray-300"
              aria-label="Previous testimonials"
            >
              <HiChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              disabled={!canScrollRight}
              className="absolute -right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center text-gray-600 hover:text-gold disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 active:scale-95 dark:bg-gray-800 dark:text-gray-300"
              aria-label="Next testimonials"
            >
              <HiChevronRight size={20} />
            </button>
          </>
        )}

        {items.length > itemsPerView && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current 
                    ? 'bg-gold w-6' 
                    : 'bg-gray-300 w-2 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600'
                }`}
                aria-label={`Go to testimonial page ${i + 1}`}
              />
            ))}
          </div>
        )}

        {items.length > itemsPerView && (
          <div className="text-center text-sm text-gray-400 mt-3">
            {current + 1} / {maxIndex + 1}
          </div>
        )}
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
