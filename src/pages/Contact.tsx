import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-luxury-black pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            تواصل <span className="gold-text">معنا</span>
          </motion.h1>
          <p className="text-white/60 text-lg">
            نحن هنا للإجابة على جميع استفساراتكم ومساعدتكم في تخطيط ليلتكم المميزة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl border-gold/20 space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">اتصل بنا</h4>
                  <p className="text-white/60 text-sm">+212 661-158305</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">واتساب</h4>
                  <p className="text-white/60 text-sm">متاح 24/7 للرد السريع</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">ساعات العمل</h4>
                  <p className="text-white/60 text-sm">يومياً من 9:00 صباحاً إلى 9:00 مساءً</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">الموقع</h4>
                  <p className="text-white/60 text-sm">المغرب، منطقة عين صداق / هوارة</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border-gold/20 flex justify-center gap-6">
              <a href="https://www.facebook.com/qa.t.afrah.alhwlndy.hwart" target="_blank" className="text-gold hover:scale-110 transition-transform">
                <Facebook size={32} />
              </a>
              <a href="#" className="text-gold hover:scale-110 transition-transform">
                <Instagram size={32} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass p-8 md:p-12 rounded-3xl border-gold/20 h-full">
              <h3 className="text-2xl font-serif font-bold text-gold mb-8">أرسل لنا رسالة</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    placeholder="الاسم الكامل" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                  />
                  <input 
                    type="email" 
                    placeholder="البريد الإلكتروني" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="الموضوع" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                />
                <textarea 
                  rows={6} 
                  placeholder="رسالتك..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors text-right resize-none"
                ></textarea>
                <button className="w-full py-5 gold-gradient text-luxury-black font-bold rounded-xl text-xl shadow-2xl shadow-gold/20 hover:scale-[1.02] transition-transform">
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
