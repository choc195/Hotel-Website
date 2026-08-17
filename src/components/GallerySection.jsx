import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight, HiPhotograph } from 'react-icons/hi';
import { galleryImages } from '../data/mockData';

export default function GallerySection() {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="py-24 px-4 bg-white dark:bg-gray-950">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm tracking-[0.2em] uppercase">Gallery</span>
          <h2 className="section-title dark:text-white">Our Hotel & Restaurant</h2>
          <div className="w-20 h-1 bg-gold rounded-full mx-auto mb-4" />
          <p className="section-subtitle dark:text-gray-400">A glimpse into the spaces and experiences that await you</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-400">
              <HiPhotograph className="mx-auto text-5xl mb-3 opacity-30" />
              <p className="text-sm">Gallery coming soon</p>
            </div>
          ) : galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * i }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              onClick={() => setSelected(i)}
            >
              <img src={img.url} alt={img.title} className="w-full h-full object-cover min-h-[200px] group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white font-medium text-sm">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
              onClick={() => setSelected(null)}
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-white/70 hover:text-white z-10"><HiX size={28} /></button>
              <button onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + galleryImages.length) % galleryImages.length); }} className="absolute left-4 text-white/70 hover:text-white"><HiChevronLeft size={36} /></button>
              <button onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % galleryImages.length); }} className="absolute right-4 text-white/70 hover:text-white"><HiChevronRight size={36} /></button>
              <motion.img
                key={selected}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={galleryImages[selected].url}
                alt={galleryImages[selected].title}
                className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <p className="absolute bottom-8 text-white/70 text-sm">{galleryImages[selected].title}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
