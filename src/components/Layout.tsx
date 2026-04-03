import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'قاعاتنا', path: '/halls' },
    { name: 'الأسعار', path: '/pricing' },
    { name: 'المعرض', path: '/gallery' },
    { name: 'الحجز', path: '/booking' },
    { name: 'المدونة', path: '/blog' },
    { name: 'اتصل بنا', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500",
      scrolled ? "bg-luxury-black/90 backdrop-blur-md py-4 shadow-2xl border-b border-gold/20" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span className="text-luxury-black font-bold text-2xl">H</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gold font-bold text-xl leading-none tracking-wider">الهولندي</span>
            <span className="text-white/60 text-[10px] uppercase tracking-[0.2em]">Luxury Events</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold relative group",
                location.pathname === link.path ? "text-gold" : "text-white/80"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 right-0 h-0.5 bg-gold transition-all duration-300",
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          <a 
            href="https://wa.me/212661158305" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-2.5 gold-gradient text-luxury-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-gold/20"
          >
            <MessageCircle size={18} />
            احجز الآن
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-luxury-black border-t border-gold/20 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium py-2 border-b border-white/5",
                    location.pathname === link.path ? "text-gold" : "text-white/80"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://wa.me/212661158305" 
                className="mt-4 w-full py-4 gold-gradient text-luxury-black font-bold rounded-xl text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                تواصل معنا عبر واتساب
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-black border-t border-gold/20 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
                <span className="text-luxury-black font-bold text-xl">H</span>
              </div>
              <span className="text-gold font-bold text-2xl">قاعة الهولندي</span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              نحن هنا لنحول أحلامكم إلى واقع ملموس. خبرة سنوات في تنظيم أرقى الحفلات والمناسبات في المغرب.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/qa.t.afrah.alhwlndy.hwart" target="_blank" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-white/70">
              <li><Link to="/halls" className="hover:text-gold transition-colors">قاعاتنا</Link></li>
              <li><Link to="/pricing" className="hover:text-gold transition-colors">باقات الأسعار</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">معرض الصور</Link></li>
              <li><Link to="/booking" className="hover:text-gold transition-colors">احجز الآن</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold" />
                <span>+212 661-158305</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} className="text-gold" />
                <span>واتساب متاح 24/7</span>
              </li>
              <li className="text-sm">المغرب، منطقة عين صداق / هوارة</li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold text-lg mb-6">النشرة البريدية</h4>
            <p className="text-white/60 text-sm mb-4">اشترك للحصول على آخر العروض والمقالات.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-gold"
              />
              <button className="gold-gradient text-luxury-black px-4 py-2 rounded-lg font-bold">
                تم
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} قاعة أفراح الهولندي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "مرحباً بك في قاعة الهولندي! كيف يمكنني مساعدتك اليوم؟", isBot: true }
  ]);

  const handleQuickAction = (action: string) => {
    let response = "";
    if (action === "prices") response = "تبدأ أسعارنا من 7000 درهم لـ 10 طاولات في رياض الأفراح، و8000 درهم في القاعة الكبرى والفيلا. هل تود رؤية تفاصيل أكثر؟";
    if (action === "booking") response = "يمكنك الحجز مباشرة عبر صفحة الحجز أو التواصل معنا عبر الواتساب على الرقم 0661158305.";
    if (action === "halls") response = "لدينا 3 فضاءات فاخرة: القاعة الكبرى، فيلا الهولندي، ورياض الأفراح. كل منها يتميز بطابع خاص.";
    
    setMessages([...messages, { text: action === "prices" ? "ما هي الأسعار؟" : action === "booking" ? "كيف أحجز؟" : "أريد معرفة القاعات", isBot: false }, { text: response, isBot: true }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-80 h-96 glass rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="gold-gradient p-4 flex items-center gap-3">
              <div className="w-8 h-8 bg-luxury-black rounded-full flex items-center justify-center">
                <span className="text-gold text-xs font-bold">AI</span>
              </div>
              <span className="text-luxury-black font-bold">مساعد الهولندي الذكي</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex", msg.isBot ? "justify-start" : "justify-end")}>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.isBot ? "bg-white/10 text-white" : "gold-gradient text-luxury-black font-medium"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/10 space-y-2">
              <div className="flex flex-wrap gap-2">
                <button onClick={() => handleQuickAction('prices')} className="text-[10px] bg-white/5 hover:bg-gold/20 border border-gold/30 rounded-full px-3 py-1 transition-colors">الأسعار</button>
                <button onClick={() => handleQuickAction('halls')} className="text-[10px] bg-white/5 hover:bg-gold/20 border border-gold/30 rounded-full px-3 py-1 transition-colors">القاعات</button>
                <button onClick={() => handleQuickAction('booking')} className="text-[10px] bg-white/5 hover:bg-gold/20 border border-gold/30 rounded-full px-3 py-1 transition-colors">الحجز</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 gold-gradient rounded-full shadow-2xl flex items-center justify-center text-luxury-black hover:scale-110 transition-transform"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};
