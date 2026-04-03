import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, CheckCircle2, ArrowLeft, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VENUES, MENUS, TESTIMONIALS } from '../constants';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.img 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src="https://i.postimg.cc/ppDNqD5D/IMG-20260403-WA0000.jpg" 
          className="w-full h-full object-cover"
          alt="Luxury Wedding Venue"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="inline-block px-4 py-1 border border-gold/50 rounded-full text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Luxury Wedding Venue
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            قاعة أفراح <span className="gold-text">الهولندي</span>
          </h1>
          <p className="text-gold-light text-xl md:text-2xl font-light italic">
            ✨ حيث تتحول مناسبتك إلى ذكرى لا تُنسى
          </p>
          
          <div className="max-w-2xl mx-auto text-white/80 text-lg leading-relaxed mt-8">
            في قاعة أفراح الهولندي نقدم تجربة احتفال استثنائية تجمع بين الفخامة، التنظيم الاحترافي، والأجواء الساحرة.
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
            <a 
              href="https://wa.me/212661158305" 
              target="_blank"
              className="px-10 py-4 gold-gradient text-luxury-black font-bold rounded-full text-lg shadow-2xl shadow-gold/30 hover:scale-105 transition-transform flex items-center gap-3"
            >
              <MessageCircle size={24} />
              احجز الآن عبر الواتساب
            </a>
            <Link 
              to="/halls"
              className="px-10 py-4 border border-white/20 hover:border-gold/50 backdrop-blur-sm rounded-full text-white font-bold text-lg transition-all hover:bg-white/5"
            >
              اكتشف قاعاتنا
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {['فضاءات أنيقة', 'تنظيم احترافي', 'فريق متخصص', 'عروض مميزة'].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 text-white/70 text-sm justify-center"
              >
                <CheckCircle2 size={16} className="text-gold" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50"
      >
        <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section className="py-24 bg-luxury-gray relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">قوائم الضيافة <span className="gold-text">الملكية</span></h2>
          <p className="text-white/60 max-w-xl mx-auto">نقدم لكم تشكيلة من أشهى المأكولات المغربية المحضرة بأيدي أمهر الطهاة لضمان رضا ضيوفكم.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {MENUS.map((menu, idx) => (
            <motion.div
              key={menu.id}
              whileHover={{ y: -10 }}
              className="glass p-8 md:p-12 rounded-3xl border-gold/10 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-gold mb-2">{menu.title}</h3>
                  <p className="text-white/40 text-sm">باقة متكاملة للمناسبات</p>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-bold text-white">{menu.price}</span>
                  <span className="text-gold text-sm block">درهم / للطاولة</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {menu.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/80">
                    <CheckCircle2 size={20} className="text-gold shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/booking" 
                className="w-full py-4 border border-gold/30 rounded-xl flex items-center justify-center gap-2 text-gold font-bold group-hover:bg-gold group-hover:text-luxury-black transition-all"
              >
                اختيار هذه القائمة
                <ArrowLeft size={20} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HallsPreview = () => {
  return (
    <section className="py-24 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">فضاءاتنا <span className="gold-text">الساحرة</span></h2>
            <p className="text-white/60 max-w-xl">اختر المكان الذي يناسب ذوقك وحجم مناسبتك من بين أرقى القاعات في المنطقة.</p>
          </div>
          <Link to="/halls" className="text-gold flex items-center gap-2 hover:gap-4 transition-all font-bold">
            عرض كل القاعات <ArrowLeft size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VENUES.map((venue) => (
            <motion.div 
              key={venue.id}
              whileHover={{ scale: 1.02 }}
              className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src={venue.images[0]} 
                alt={venue.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 space-y-4">
                <h3 className="text-2xl font-bold text-white">{venue.name}</h3>
                <p className="text-white/70 text-sm line-clamp-2">{venue.description}</p>
                <Link 
                  to={`/halls/${venue.slug}`}
                  className="inline-flex items-center gap-2 text-gold font-bold group/btn"
                >
                  استكشف القاعة
                  <ArrowLeft size={18} className="group-hover/btn:-translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-luxury-gray overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">آراء <span className="gold-text">عملائنا</span></h2>
          <p className="text-white/60">شهادات نعتز بها من عائلات شاركتنا أجمل لحظاتها.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass p-8 rounded-3xl relative"
            >
              <Quote className="text-gold/20 absolute top-6 left-6" size={48} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}
              </div>
              <p className="text-white/80 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center font-bold text-luxury-black">
                  {t.name[0]}
                </div>
                <span className="font-bold text-gold">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="bg-luxury-black">
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
            {[
              { title: 'تنظيم احترافي', desc: 'فريق خبير لكل التفاصيل' },
              { title: 'فضاءات فاخرة', desc: 'تصاميم ملكية ساحرة' },
              { title: 'طاقم محترف', desc: 'خدمة فندقية متميزة' },
              { title: 'أسعار مناسبة', desc: 'باقات تناسب الجميع' },
              { title: 'تجربة مميزة', desc: 'ليلة لا تنسى أبداً' }
            ].map((f, i) => (
              <div key={i} className="space-y-2">
                <div className="text-gold font-bold text-lg">{f.title}</div>
                <div className="text-white/40 text-sm">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HallsPreview />
      <MenuSection />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://i.postimg.cc/mtQx8Q1S/IMG-20260402-WA0002.jpg" className="w-full h-full object-cover opacity-20" alt="CTA Background" />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">هل أنت مستعد لبدء <span className="gold-text">قصتك؟</span></h2>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-12">
            تواصل معنا اليوم للحصول على استشارة مجانية وجولة خاصة في قاعاتنا الفاخرة.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/booking" className="px-12 py-5 gold-gradient text-luxury-black font-bold rounded-full text-xl shadow-xl shadow-gold/20 hover:scale-105 transition-transform">
              احجز موعداً الآن
            </Link>
            <a href="tel:212661158305" className="px-12 py-5 border border-gold/50 text-gold font-bold rounded-full text-xl hover:bg-gold/10 transition-all">
              اتصل بنا مباشرة
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
