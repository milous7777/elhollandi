export const VENUES = [
  {
    id: 'grand-hall',
    name: 'قاعة أفراح الهولندي (القاعة الكبرى)',
    slug: 'grand-hall',
    description: 'جوهرة التاج في مجموعتنا، تتميز بمساحات شاسعة وتصميم ملكي يجمع بين الأصالة المغربية والفخامة العصرية.',
    location: 'https://maps.app.goo.gl/XRM7rJHJSX4o88uq8',
    images: [
      'https://i.postimg.cc/WhMRXMq6/IMG-20260402-WA0000(1).jpg',
      'https://i.postimg.cc/mtQx8Q1S/IMG-20260402-WA0002.jpg',
      'https://i.postimg.cc/HVQGBQ8z/IMG-20260402-WA0004.jpg',
      'https://i.postimg.cc/kBxrfxRv/IMG-20260402-WA0005.jpg',
      'https://i.postimg.cc/ppDNqD5D/IMG-20260403-WA0000.jpg',
      'https://i.postimg.cc/D8qVBq4S/IMG-20260403-WA0001.jpg'
    ],
    pricing: [
      { tables: 10, price: 8000 },
      { tables: 15, price: 11000 },
      { tables: 20, price: 14000 },
      { tables: 25, price: 17000 },
      { tables: 30, price: 19500 }
    ]
  },
  {
    id: 'villa',
    name: 'فيلا الهولندي',
    slug: 'villa',
    description: 'للباحثين عن الخصوصية والرقي، توفر فيلا الهولندي أجواءً حميمية وفاخرة مع حدائق غناء ومرافق متكاملة.',
    location: 'https://maps.app.goo.gl/UkgcTMHUQ7Ecc5pd9',
    images: [
      'https://i.postimg.cc/Wtqtpfxh/IMG-20260403-WA0002.jpg',
      'https://i.postimg.cc/s1G1f0b1/IMG-20260403-WA0003.jpg',
      'https://i.postimg.cc/PNvNfF0J/IMG-20260403-WA0004.jpg',
      'https://i.postimg.cc/85qzKbj0/IMG-20260403-WA0006.jpg',
      'https://i.postimg.cc/qRm8zSDc/IMG-20260403-WA0011.jpg',
      'https://i.postimg.cc/fWp9px6G/IMG-20260403-WA0012.jpg'
    ],
    pricing: [
      { tables: 10, price: 8000 },
      { tables: 15, price: 11000 },
      { tables: 20, price: 14000 },
      { tables: 25, price: 17000 },
      { tables: 30, price: 19500 }
    ]
  },
  {
    id: 'riad',
    name: 'رياض الأفراح الهولندي (عين صداق)',
    slug: 'riad',
    description: 'سحر العمارة التقليدية يلتقي مع خدماتنا الاحترافية في رياض الأفراح، المكان المثالي للاحتفالات الأصيلة.',
    location: 'https://maps.app.goo.gl/uGiHwiQvoCDuLghh9',
    images: [
      'https://i.postimg.cc/8sGL7vgv/IMG-20260403-WA0007.jpg',
      'https://i.postimg.cc/kDCW2SPK/IMG-20260403-WA0008.jpg',
      'https://i.postimg.cc/mh47P9W7/IMG-20260403-WA0009.jpg',
      'https://i.postimg.cc/mh47P9WF/IMG-20260403-WA0010.jpg',
      'https://i.postimg.cc/F1v0YSXR/IMG-20260403-WA0015.jpg'
    ],
    pricing: [
      { tables: 10, price: 7000 },
      { tables: 15, price: 9500 },
      { tables: 20, price: 12000 },
      { tables: 25, price: 14000 },
      { tables: 30, price: 16500 }
    ]
  }
];

export const MENUS = [
  {
    id: 1,
    title: 'قائمة الضيافة الفاخرة',
    price: 2200,
    items: [
      'استقبال ملكي: حليب وتمر محشو',
      'عصائر طبيعية طازجة (4 أنواع مختارة)',
      'تشكيلة حلويات السهرة الراقية (Gâteaux soirée prestige)',
      'الطبق الرئيسي 1: دجاج محمر بالدغميرة الأصيلة (4 دجاجات للطاولة)',
      'الطبق الرئيسي 2: لحم بالبرقوق والمشمش واللوز المقرمش (3kg للطاولة)',
      'التحلية: فواكه موسمية متنوعة (6-7 أنواع)',
      'مشروبات غازية ومياه معدنية فاخرة',
      'شاي مغربي أصيل مع تشكيلة حلويات مغربية'
    ]
  },
  {
    id: 2,
    title: 'قائمة النخبة (Elite)',
    price: 2800,
    items: [
      'استقبال ملكي: حليب وتمر محشو باللوز والكركاع',
      'عصائر طبيعية بريميوم + حلويات بريستيج',
      'الطبق الرئيسي: ظلعة محمرة بالفواكه الجافة واللوز (تقديم ملكي)',
      'باقي تفاصيل القائمة الأولى متضمنة بجودة أعلى',
      'خدمة نادلين محترفين بزي رسمي موحد'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'سارة العلمي',
    text: 'كانت حفلة زفافنا رائعة جداً، التنظيم كان فوق الخيال وكل التفاصيل كانت مثالية.',
    rating: 5
  },
  {
    name: 'محمد بناني',
    text: 'أفضل قاعة حفلات في المنطقة، الخدمة احترافية جداً والأكل لذيذ بشهادة الجميع.',
    rating: 5
  },
  {
    name: 'ليلى الإدريسي',
    text: 'تنظيم رائع وفريق عمل بشوش ومتعاون. شكراً لقاعة الهولندي على ليلة العمر.',
    rating: 5
  }
];
