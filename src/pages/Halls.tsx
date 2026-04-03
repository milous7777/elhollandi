import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { VENUES } from '../constants';

export default function Halls() {
  return (
    <div className="bg-luxury-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            فضاءاتنا <span className="gold-text">الفاخرة</span>
          </motion.h1>
          <p className="text-white/60 text-lg">
            نقدم لكم ثلاثة فضاءات متميزة، كل منها يحمل طابعاً خاصاً يجمع بين الفخامة والراحة.
          </p>
        </div>

        <div className="space-y-24">
          {VENUES.map((venue, i) => (
            <motion.div 
              key={venue.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 gold-gradient opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src={venue.images[0]} 
                    alt={venue.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gold">{venue.name}</h2>
                <p className="text-white/70 text-lg leading-relaxed">
                  {venue.description}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 glass rounded-2xl border-gold/10">
                    <span className="text-gold block text-sm mb-1">السعة</span>
                    <span className="text-white font-bold">حتى 300 شخص</span>
                  </div>
                  <div className="p-4 glass rounded-2xl border-gold/10">
                    <span className="text-gold block text-sm mb-1">الأسعار تبدأ من</span>
                    <span className="text-white font-bold">{venue.pricing[0].price} درهم</span>
                  </div>
                </div>
                <div className="pt-8 flex gap-4">
                  <Link 
                    to={`/halls/${venue.slug}`}
                    className="px-8 py-4 gold-gradient text-luxury-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    عرض التفاصيل الكاملة
                    <ArrowLeft size={20} />
                  </Link>
                  <Link 
                    to="/booking"
                    className="px-8 py-4 border border-gold/30 text-gold font-bold rounded-xl hover:bg-gold/5 transition-colors"
                  >
                    احجز الآن
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
