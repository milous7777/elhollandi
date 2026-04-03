import React from 'react';
import { motion } from 'motion/react';
import { VENUES } from '../constants';

export default function Gallery() {
  const allImages = VENUES.flatMap(v => v.images);

  return (
    <div className="bg-luxury-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            معرض <span className="gold-text">الصور</span>
          </motion.h1>
          <p className="text-white/60 text-lg">
            لمحات من الفخامة والجمال في فضاءاتنا المختلفة. كل زاوية تحكي قصة نجاح.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {allImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.1 }}
              className="relative group rounded-2xl overflow-hidden cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-luxury-black bg-gold px-4 py-2 rounded-full font-bold text-sm">تكبير الصورة</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
