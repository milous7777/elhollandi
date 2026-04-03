import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Home, Send, MessageCircle, CheckCircle } from 'lucide-react';
import { VENUES } from '../constants';

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    tables: '',
    venue: VENUES[0].name
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    const message = `طلب حجز جديد:
الاسم: ${formData.name}
الهاتف: ${formData.phone}
التاريخ: ${formData.date}
عدد الطاولات: ${formData.tables}
القاعة المختارة: ${formData.venue}`;
    
    const whatsappUrl = `https://wa.me/212661158305?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 2000);
  };

  return (
    <div className="bg-luxury-black pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold">احجز <span className="gold-text">ليلة العمر</span></h1>
            <p className="text-white/60 text-lg leading-relaxed">
              املأ النموذج التالي وسيقوم فريقنا بالتواصل معك خلال أقل من 24 ساعة لتأكيد التفاصيل وترتيب زيارة للقاعة.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'تأكيد فوري', desc: 'نقوم بمعالجة طلباتكم بسرعة فائقة' },
                { title: 'زيارة ميدانية', desc: 'يمكنكم زيارة القاعة قبل الحجز النهائي' },
                { title: 'مرونة في الدفع', desc: 'خيارات دفع ميسرة وتسهيلات' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 md:p-12 rounded-3xl border-gold/20 shadow-2xl relative overflow-hidden"
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 space-y-6"
              >
                <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={40} className="text-luxury-black" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-gold">شكراً لثقتكم!</h2>
                <p className="text-white/70">يتم الآن توجيهكم إلى واتساب لإتمام الطلب...</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm text-gold font-medium">الاسم الكامل</label>
                  <div className="relative">
                    <input 
                      required
                      type="text" 
                      placeholder="أدخل اسمك الكامل"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <Users className="absolute right-4 top-4 text-white/30" size={20} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gold font-medium">رقم الهاتف</label>
                    <div className="relative">
                      <input 
                        required
                        type="tel" 
                        placeholder="06XXXXXXXX"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                      <MessageCircle className="absolute right-4 top-4 text-white/30" size={20} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gold font-medium">تاريخ المناسبة</label>
                    <div className="relative">
                      <input 
                        required
                        type="date" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-gold transition-colors text-white/70 text-right"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                      <Calendar className="absolute right-4 top-4 text-white/30" size={20} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gold font-medium">عدد الطاولات</label>
                    <div className="relative">
                      <input 
                        required
                        type="number" 
                        placeholder="مثلاً: 20"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-gold transition-colors text-right"
                        value={formData.tables}
                        onChange={(e) => setFormData({...formData, tables: e.target.value})}
                      />
                      <Users className="absolute right-4 top-4 text-white/30" size={20} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gold font-medium">اختيار القاعة</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-gold transition-colors appearance-none text-white/70 text-right"
                        value={formData.venue}
                        onChange={(e) => setFormData({...formData, venue: e.target.value})}
                      >
                        {VENUES.map(v => <option key={v.id} value={v.name} className="bg-luxury-black">{v.name}</option>)}
                      </select>
                      <Home className="absolute right-4 top-4 text-white/30" size={20} />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 gold-gradient text-luxury-black font-bold rounded-xl text-xl shadow-2xl shadow-gold/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-3"
                >
                  إرسال طلب الحجز
                  <Send size={24} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
