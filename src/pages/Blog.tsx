import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: 1,
    title: 'أفضل قاعة أفراح في المغرب: كيف تختار المكان المثالي؟',
    excerpt: 'اختيار قاعة الزفاف هو القرار الأهم في رحلة تنظيم حفل العمر. إليك أهم المعايير التي يجب مراعاتها...',
    date: '2024-03-15',
    author: 'إدارة الهولندي',
    image: 'https://i.postimg.cc/ppDNqD5D/IMG-20260403-WA0000.jpg'
  },
  {
    id: 2,
    title: 'تنظيم حفلات فاخرة: أسرار النجاح من خبراء قاعة الهولندي',
    excerpt: 'التنظيم الاحترافي يتطلب اهتماماً بأدق التفاصيل. في هذا المقال نشارككم بعض الأسرار لضمان ليلة مثالية...',
    date: '2024-03-10',
    author: 'فريق التنظيم',
    image: 'https://i.postimg.cc/mtQx8Q1S/IMG-20260402-WA0002.jpg'
  },
  {
    id: 3,
    title: 'أحدث صيحات ديكورات الأعراس المغربية لعام 2024',
    excerpt: 'بين الأصالة والمعاصرة، تتنوع ديكورات الأعراس المغربية. اكتشفوا معنا أجمل الأفكار لهذا الموسم...',
    date: '2024-03-05',
    author: 'مصمم الديكور',
    image: 'https://i.postimg.cc/HVQGBQ8z/IMG-20260402-WA0004.jpg'
  }
];

export default function Blog() {
  return (
    <div className="bg-luxury-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-6"
          >
            مدونة <span className="gold-text">الهولندي</span>
          </motion.h1>
          <p className="text-white/60 text-lg">
            نصائح، أفكار، وآخر أخبار عالم الأعراس والمناسبات الفاخرة في المغرب.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-gold text-luxury-black px-4 py-1 rounded-full text-xs font-bold">
                  SEO Optimized
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white/40 text-xs">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-white/60 text-sm line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-gold font-bold text-sm group/link"
                >
                  اقرأ المزيد
                  <ArrowLeft size={16} className="group-hover/link:-translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
