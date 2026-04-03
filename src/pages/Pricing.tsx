import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { VENUES } from '../constants';

export default function Pricing() {
  return (
    <div className="bg-luxury-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            باقات <span className="gold-text">الأسعار</span>
          </motion.h1>
          <p className="text-white/60 text-lg">
            نقدم لكم خيارات متنوعة تناسب مختلف الميزانيات مع الحفاظ على أعلى معايير الجودة والفخامة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VENUES.map((venue, idx) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass p-8 rounded-3xl border-gold/10 flex flex-col h-full"
            >
              <h3 className="text-2xl font-bold text-gold mb-2">{venue.name}</h3>
              <p className="text-white/40 text-sm mb-8">باقات حسب عدد الطاولات</p>
              
              <div className="flex-1 space-y-4 mb-10">
                {venue.pricing.map((p, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5 hover:border-gold/30 transition-colors">
                    <span className="text-white/80 font-medium">{p.tables} طاولات</span>
                    <span className="text-xl font-bold text-gold">{p.price} درهم</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-10">
                <h4 className="text-white font-bold text-sm uppercase tracking-wider">الخدمات المتضمنة:</h4>
                <ul className="space-y-3">
                  {['القاعة مجهزة بالكامل', 'الإضاءة والصوت', 'طاقم الخدمة (اختياري)', 'جناح العروسين', 'موقف سيارات'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle2 size={14} className="text-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={`https://wa.me/212661158305?text=أريد الاستفسار عن أسعار ${venue.name}`}
                className="w-full py-4 gold-gradient text-luxury-black font-bold rounded-xl text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                احجز الآن
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 glass p-10 rounded-3xl border-gold/20 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gold mb-6">ملاحظات هامة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right">
            <div className="space-y-4">
              <p className="text-white/70">✔️ الأسعار تشمل كراء القاعة فقط (إلا في حالة اختيار باقة الطعام).</p>
              <p className="text-white/70">✔️ يجب دفع تسبيق لتأكيد الحجز.</p>
            </div>
            <div className="space-y-4">
              <p className="text-white/70">✔️ تتوفر باقات مخصصة للمناسبات الصغيرة (أقل من 10 طاولات).</p>
              <p className="text-white/70">✔️ عروض خاصة لحفلات وسط الأسبوع.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
