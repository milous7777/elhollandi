import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Users, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { VENUES } from '../constants';

export default function HallDetail() {
  const { slug } = useParams();
  const venue = VENUES.find(v => v.slug === slug);

  if (!venue) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-black pt-20">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-serif text-gold">القاعة غير موجودة</h1>
          <Link to="/halls" className="text-white hover:text-gold flex items-center justify-center gap-2">
            <ArrowRight size={20} /> العودة للقاعات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-luxury-black pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <img 
          src={venue.images[0]} 
          className="w-full h-full object-cover" 
          alt={venue.name} 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center space-y-4 px-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif font-bold text-white"
            >
              {venue.name}
            </motion.h1>
            <div className="flex items-center justify-center gap-4 text-gold">
              <span className="flex items-center gap-1"><MapPin size={18} /> هوارة، المغرب</span>
              <span className="flex items-center gap-1"><Users size={18} /> حتى 300 شخص</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-gold">عن القاعة</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                {venue.description}
                <br /><br />
                تعتبر هذه القاعة من أرقى الفضاءات التي نوفرها، حيث تم تصميمها خصيصاً لتلبي تطلعات الباحثين عن التميز. نضمن لكم تنظيماً احترافياً يشمل كل جوانب الحفل من الإضاءة، الصوت، الديكور، والخدمة.
              </p>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-serif font-bold text-gold">معرض الصور</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {venue.images.map((img, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                  >
                    <img 
                      src={img} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      alt={`${venue.name} gallery ${i}`}
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-serif font-bold text-gold">الموقع الجغرافي</h2>
              <div className="h-96 rounded-3xl overflow-hidden border border-gold/20">
                <iframe 
                  src={venue.location.replace('maps.app.goo.gl', 'www.google.com/maps/embed')}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Sidebar / Pricing */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl border-gold/20 sticky top-32">
              <h3 className="text-2xl font-bold text-gold mb-6">باقات الأسعار</h3>
              <div className="space-y-4 mb-8">
                {venue.pricing.map((p, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-white/80">{p.tables} طاولات</span>
                    <span className="text-xl font-bold text-white">{p.price} درهم</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4">
                <h4 className="font-bold text-white">المميزات المتضمنة:</h4>
                <ul className="space-y-2 text-sm text-white/60">
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> تكييف مركزي عالي الجودة</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> نظام صوتي وإضاءة متطور</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> جناح خاص للعروسين</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> طاقم أمن ونظافة</li>
                </ul>
              </div>

              <div className="mt-10 space-y-4">
                <Link 
                  to="/booking" 
                  className="w-full py-4 gold-gradient text-luxury-black font-bold rounded-xl flex items-center justify-center gap-2"
                >
                  احجز هذه القاعة
                </Link>
                <a 
                  href="https://wa.me/212661158305"
                  className="w-full py-4 border border-gold/30 text-gold font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gold/5 transition-colors"
                >
                  <MessageCircle size={20} />
                  استفسار عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
