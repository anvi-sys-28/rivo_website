import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { EliasBook, EliasLetter, EliasNavItem } from '@/components/ui/elias-author-hero'
import type { WipeLink } from '@/components/ui/pendulum-wipe-hero'
import type { FooterColumn, FooterLink } from '@/components/ui/wordmark-reveal-footer'

export type LanguageCode = 'en' | 'ar' | 'zh' | 'es' | 'fr' | 'it'

export interface LanguageMeta {
  code: LanguageCode
  label: string
  shortLabel: string
  nativeName: string
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', label: 'ENGLISH', shortLabel: 'EN', nativeName: 'English' },
  { code: 'ar', label: 'العربية', shortLabel: 'AR', nativeName: 'Arabic' },
  { code: 'zh', label: '中文', shortLabel: 'ZH', nativeName: 'Chinese' },
  { code: 'es', label: 'ESPAÑOL', shortLabel: 'ES', nativeName: 'Español' },
  { code: 'fr', label: 'FRANÇAIS', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'it', label: 'ITALIANO', shortLabel: 'IT', nativeName: 'Italiano' },
]

export interface Translations {
  hero: {
    navStatus: { label: string; detail: string }
    navLinks: { left: EliasNavItem[]; right: EliasNavItem[] }
    navCta: { label: string; href: string }
    intro: { roles: string[]; headline: string[]; description: string }
    books: EliasBook[]
    bookCard: { href: string; open: string; close: string; folio: string }
    letter: EliasLetter
  }
  metrics: {
    headingPrefix: string
    headingAccent: string
    labels: [string, string, string, string, string]
  }
  about: {
    pill: string
    words: string[]
    stats: Array<{ label: string; suffix: string }>
    pendulum: {
      links: WipeLink[]
      questions: string[]
      answers: string[]
      tagline: string
      ctaLabel: string
    }
  }
  closing: {
    heading: string
    faqs: Array<{ q: string; a: string; open?: boolean }>
    tagline: string
    copy: string
  }
  faq: {
    headline: string
    intro: string
    ticker: string[]
    searchLabel: string
    contactPrompt: string
    contactLabel: string
  }
  footer: {
    columns: FooterColumn[]
    status: string
    newsletterPlaceholder: string
    newsletterButton: string
    newsletterDone: string
    legal: FooterLink[]
  }
}

const EN: Translations = {
  hero: {
    navStatus: { label: 'Global', detail: 'DXB · OM · UK · SG' },
    navLinks: {
      left: [
        { label: 'Quick Order', href: '#top', active: true },
        { label: 'Services', href: '#about' },
      ],
      right: [
        { label: 'Partners', href: '#about' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    navCta: { label: 'Get the app', href: '#faq' },
    intro: {
      roles: ['Food', 'Groceries', 'Parcels'],
      headline: ['Everything delivered,', 'in one simple app.'],
      description:
        'Quick Order gets your meal in seconds. Fresh vegetables and groceries at your door. Parcels moved across the city.',
    },
    books: [
      {
        label: 'Food Delivery',
        title: 'Food Delivery',
        coverLines: ['Food', 'Delivery'],
        topics: ['Biryani', 'Burgers'],
        art: 'sunrise',
        coverImage: '/assets/food-delivery.webp',
        colors: { cover: '#f5ede0', type: '#171412', spine: '#1ce03b' },
        chapter: '01 · Hot Kitchens',
        chapterTitle: 'Meals & Drinks',
        text: 'Chicken biryani, Yemeni biryani, roti, curd rice, burgers, crispy fried chicken, french fries, milkshakes & hot coffee.',
      },
      {
        label: 'Fresh Vegetables',
        title: 'Fresh Vegetables',
        coverLines: ['Fresh', 'Veggies'],
        topics: ['Farm', 'Produce'],
        art: 'lamp',
        coverImage: '/assets/fresh-vegetables.webp',
        colors: { cover: '#d8ecd8', type: '#171412', spine: '#1ce03b' },
        chapter: '02 · Daily Harvest',
        chapterTitle: 'Crisp Produce',
        text: 'Fresh carrots, tomatoes, onions, curry leaves, brinjal & potatoes picked daily from local stores and farms.',
      },
      {
        label: 'Cargo Parcels',
        title: 'Cargo Parcels',
        coverLines: ['Cargo', 'Parcels'],
        topics: ['Home', 'Vehicles'],
        art: 'path',
        coverImage: '/assets/cargo-parcels.webp',
        colors: { cover: '#e2daf0', type: '#171412', spine: '#1ce03b' },
        chapter: '03 · 4 Countries',
        chapterTitle: 'Move Anything',
        text: 'Sofas, TVs, beds, bikes & cars moved safely across Dubai, Oman, the UK & Singapore with clear upfront pricing.',
      },
    ],
    bookCard: { href: '#about', open: 'Explore', close: 'Close and show next service', folio: 'RIVO' },
    letter: {
      eyebrow: 'The RIVO Promise',
      greeting: 'Dear Customer,',
      greetings: [
        'Dear Customer,',
        'Dear Customer,',
        'Dear Customer,',
        'Dear Customer,',
      ],
      stamp: 'Handled Safely',
      postmark: 'RIVO',
      seal: 'R',
      sealing: 'Sending with Care',
      counter: 'Order Care',
      messages: [
        'Your order is being processed right now. Every dish is sealed hot, checked carefully, and handled with care from kitchen to door.',
        'Fresh vegetables and groceries are hand-picked, packed cleanly, and protected so everything arrives crisp and fresh.',
        'From fragile boxes to home cargo, every parcel is secured safely and tracked live on the map until handover.',
        'Your delivery is on the way — handled safely by our trained riders with care at every step.',
      ],
      attachments: [
        [
          { src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.webp', alt: 'Pasta' },
          { src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).webp', alt: 'Masala Dosa' },
          { src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.webp', alt: 'Burgers' },
        ],
        [
          { src: '/fresh/Gemini_Generated_Image_9teua29teua29teu.webp', alt: 'Fresh Vegetables' },
          { src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (2).webp', alt: 'Tomatoes and Peppers' },
          { src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (1).webp', alt: 'Broccoli and Spinach' },
        ],
        [
          { src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).webp', alt: 'Moving Boxes' },
          { src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.webp', alt: 'Sofas and Living Room' },
          { src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (3).webp', alt: 'TVs and Appliances' },
        ],
        [
          { src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).webp', alt: 'Pizzas' },
          { src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).webp', alt: 'Avocados and Radish' },
          { src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (3).webp', alt: 'Commercial Pallets' },
        ],
      ],
    },
  },
  metrics: {
    headingPrefix: 'RIVO by the',
    headingAccent: 'stats',
    labels: ['Partners & customers', 'Quick orders delivered', 'Customer review', 'Kitchens & stores', 'Dubai · Oman · UK · SG'],
  },
  about: {
    pill: 'ABOUT US',
    words: ['One', 'simple', 'app.', 'Order', 'in', 'one', 'tap,', 'pay', 'online,', 'and', 'watch', 'every', 'delivery', 'move', 'live', 'on', 'the', 'map.'],
    stats: [
      { suffix: ' apps', label: 'Customer, Partner, Admin, Website' },
      { suffix: ' charges', label: 'Hidden charges for delivery partners' },
      { suffix: ' tap', label: 'Quick Order — order in seconds' },
    ],
    pendulum: {
      links: [
        { label: 'Quick Order', href: '#top' },
        { label: 'About', href: '#about' },
        { label: 'Stats', href: '#metrics' },
        { label: 'FAQ', href: '#faq' },
      ],
      questions: ['HUNGRY\nNOW?', 'EMPTY\nFRIDGE?', 'URGENT\nPARCEL?'],
      answers: ['ONE TAP.\nORDERED.', 'FRESH AT\nYOUR DOOR.', 'ACROSS\nTHE CITY.'],
      tagline: 'Food, fresh groceries & parcels — across Dubai, Oman, UK & Singapore.',
      ctaLabel: 'Explore RIVO',
    },
  },
  closing: {
    heading: 'Questions, answered',
    faqs: [
      {
        q: 'What can I order on RIVO?',
        a: 'Food from your favourite kitchens, fresh vegetables and groceries from local stores, and parcels moved across the city — from a single bag to a full truck. All from one app, one account.',
        open: true,
      },
      {
        q: 'What is Quick Order?',
        a: 'The fastest way to buy food. A curated showcase of dishes opens the moment you open the app — pick one, confirm, done. No long menus, no checkout pages. Restaurant and store owners can list their new dishes there too.',
      },
      {
        q: 'How much do delivery partners earn?',
        a: 'Genuine money, no games. Every trip shows exactly what it pays before you accept it, with zero hidden deductions. Payouts arrive fast, and your full earning history stays in the partner app.',
      },
      {
        q: 'How do I pay for my orders?',
        a: 'Pay online with UPI, cards or wallets, or choose cash on delivery. What you see at checkout is exactly what you pay — transparent pricing, records and invoices all inside the app.',
      },
      {
        q: 'Can my restaurant or store join RIVO?',
        a: 'Yes. Kitchens, grocery stores and delivery partners can apply in minutes from the partner app. Applications reach our team the same day, and you can track the approval status inside the app.',
      },
    ],
    tagline: 'One simple app for everything you need delivered — food, fresh vegetables, groceries and parcels. Order in one tap, pay online, and track every delivery live.',
    copy: '© RIVO 2026 · All rights reserved',
  },
  faq: {
    headline: 'Questions,\nanswered',
    intro: 'Everything you need to know about Quick Order, fresh groceries, city parcels, and transparent partner earnings across Dubai, Oman, the UK, and Singapore.',
    ticker: ['QUICK ORDER', 'DUBAI · OMAN · UK · SINGAPORE', 'LIVE MAP TRACKING', 'ZERO HIDDEN CHARGES'],
    searchLabel: 'Search the answers',
    contactPrompt: 'Still have a question?',
    contactLabel: 'Get the RIVO app',
  },
  footer: {
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Quick Order', href: '#top' },
          { label: 'Food Delivery', href: '#about' },
          { label: 'Groceries', href: '#about' },
          { label: 'Parcels & Freight', href: '#about' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '#about' },
          { label: 'Partner with us', href: '#faq' },
          { label: 'Metrics', href: '#metrics' },
          { label: 'Contact', href: '#faq' },
        ],
      },
      {
        title: 'Support',
        links: [
          { label: 'Help Center', href: '#faq' },
          { label: 'Partner Support', href: '#faq' },
          { label: 'Track an Order', href: '#about' },
          { label: 'FAQs', href: '#faq' },
        ],
      },
    ],
    status: 'All hubs operational · Dubai, Oman, UK & Singapore',
    newsletterPlaceholder: 'you@rivo.app',
    newsletterButton: 'Subscribe',
    newsletterDone: 'Subscribed',
    legal: [
      { label: 'Privacy', href: '#faq' },
      { label: 'Terms', href: '#faq' },
    ],
  },
}

const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: EN,
  ar: {
    ...EN,
    hero: {
      ...EN.hero,
      navStatus: { label: 'عالمي', detail: 'دبي · عُمان · UK · SG' },
      navLinks: {
        left: [
          { label: 'طلب سريع', href: '#top', active: true },
          { label: 'الخدمات', href: '#about' },
        ],
        right: [
          { label: 'الشركاء', href: '#about' },
          { label: 'الأسئلة', href: '#faq' },
        ],
      },
      navCta: { label: 'حمّل التطبيق', href: '#faq' },
      intro: {
        roles: ['طعام', 'بقالة', 'طرود'],
        headline: ['كل ما تحتاجه', 'في تطبيق واحد.'],
        description: 'طلب سريع يصلك في ثوانٍ. خضروات وبقالة طازجة إلى بابك. وطرود عبر المدينة.',
      },
      letter: {
        ...EN.hero.letter,
        eyebrow: 'وعد RIVO',
        greeting: 'عزيزي العميل،',
        greetings: ['عزيزي العميل،', 'عزيزي العميل،', 'عزيزي العميل،', 'عزيزي العميل،'],
        stamp: 'عناية آمنة',
        sealing: 'جاري الإرسال',
        counter: 'العناية بالطلب',
        messages: [
          'طلبك قيد التجهيز الآن. كل وجبة تُغلف ساخنة وتُفحص بعناية من المطبخ حتى بابك.',
          'الخضروات الطازجة ومشترياتك اليومية تُنتقى يدوياً وتُحفظ بعناية لتصلك طازجة تماماً.',
          'من الصناديق الحساسة إلى الشحن المنزلي، كل طرد يُؤمَّن بعناية ويُتابع مباشرة على الخريطة.',
          'طلبك في طريقه إليك — يُسلّم بأمان وعناية عبر شركاء التوصيل المدربين في كل خطوة.',
        ],
      },
    },
    metrics: {
      headingPrefix: 'أرقام ومنجزات',
      headingAccent: 'RIVO',
      labels: ['شريك وعميل', 'طلب سريع مكتمل', 'تقييم العملاء', 'مطعم ومتجر', 'دبي · عُمان · UK · سنغافورة'],
    },
    about: {
      ...EN.about,
      pill: 'من نحن',
      words: ['تطبيق', 'واحد', 'بسيط.', 'اطلب', 'بضغطة', 'واحدة،', 'ادفع', 'أونلاين،', 'وتابع', 'كل', 'توصيل', 'مباشرة', 'على', 'الخريطة.'],
      pendulum: {
        ...EN.about.pendulum,
        tagline: 'طعام وبقالة طازجة وطرود — في دبي وعُمان وبريطانيا وسنغافورة.',
        ctaLabel: 'استكشف RIVO',
      },
    },
    closing: { ...EN.closing, heading: 'إجابات على أسئلتك' },
    faq: {
      ...EN.faq,
      headline: 'إجابات\nعلى أسئلتك',
      intro: 'كل ما تحتاج معرفته عن الطلب السريع والبقالة الطازجة والطرود وأرباح الشركاء في دبي وعُمان وبريطانيا وسنغافورة.',
      searchLabel: 'ابحث في الإجابات',
      contactPrompt: 'هل لديك سؤال آخر؟',
      contactLabel: 'تواصل معنا',
    },
    footer: {
      ...EN.footer,
      status: 'جميع المراكز تعمل · دبي وعُمان وبريطانيا وسنغافورة',
      newsletterButton: 'اشترك',
      newsletterDone: 'تم الاشتراك',
    },
  },
  zh: {
    ...EN,
    hero: {
      ...EN.hero,
      navStatus: { label: '全球', detail: '迪拜 · 阿曼 · 英国 · 新加坡' },
      navLinks: {
        left: [
          { label: '极速下单', href: '#top', active: true },
          { label: '服务', href: '#about' },
        ],
        right: [
          { label: '合作伙伴', href: '#about' },
          { label: '常见问题', href: '#faq' },
        ],
      },
      navCta: { label: '获取应用', href: '#faq' },
      intro: {
        roles: ['美食', '生鲜百货', '同城包裹'],
        headline: ['万物速达，', '尽在一个应用。'],
        description: 'Quick Order 秒速点餐。新鲜蔬果与日常百货直达家门。同城与货运包裹全程追踪。',
      },
      letter: {
        ...EN.hero.letter,
        eyebrow: 'RIVO 承诺',
        greeting: '亲爱的用户，',
        greetings: ['亲爱的用户，', '亲爱的用户，', '亲爱的用户，', '亲爱的用户，'],
        stamp: '安全护送',
        sealing: '用心寄出',
        counter: '订单关怀',
        messages: [
          '您的订单正在加急处理中。每一份美食都经保温密封与仔细核验，安全送达您手中。',
          '新鲜蔬果与日常百货均由人工精选、洁净打包，妥善保护以保持最佳鲜度。',
          '无论是易碎包裹还是大件家居货运，全程稳妥固定并在地图上实时追踪。',
          '您的订单正在派送途中 — 由受过专业培训的骑手每一步用心呵护送达。',
        ],
      },
    },
    metrics: {
      headingPrefix: 'RIVO 核心',
      headingAccent: '数据',
      labels: ['合作伙伴与用户', '极速订单已送达', '用户评分', '入驻餐厅与门店', '迪拜 · 阿曼 · 英国 · 新加坡'],
    },
    about: {
      ...EN.about,
      pill: '关于我们',
      words: ['一个', '简洁', '应用。', '一键', '下单，', '在线', '支付，', '地图', '实时', '追踪', '每一单', '配送。'],
      pendulum: {
        ...EN.about.pendulum,
        tagline: '美食、生鲜百货与包裹配送 — 覆盖迪拜、阿曼、英国和新加坡。',
        ctaLabel: '探索 RIVO',
      },
    },
    closing: { ...EN.closing, heading: '常见问题解答' },
    faq: {
      ...EN.faq,
      headline: '常见\n问题解答',
      intro: '了解 Quick Order 极速点餐、生鲜百货、同城包裹以及迪拜、阿曼、英国与新加坡骑手零隐藏扣费机制。',
      searchLabel: '搜索问题与解答',
      contactPrompt: '还有其他疑问？',
      contactLabel: '下载 RIVO 应用',
    },
    footer: {
      ...EN.footer,
      status: '全站点运行正常 · 迪拜、阿曼、英国与新加坡',
      newsletterButton: '订阅',
      newsletterDone: '已订阅',
    },
  },
  es: {
    ...EN,
    hero: {
      ...EN.hero,
      navStatus: { label: 'Global', detail: 'DXB · OM · UK · SG' },
      navLinks: {
        left: [
          { label: 'Pedidos', href: '#top', active: true },
          { label: 'Servicios', href: '#about' },
        ],
        right: [
          { label: 'Socios', href: '#about' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      navCta: { label: 'Descargar app', href: '#faq' },
      intro: {
        roles: ['Comida', 'Mercado', 'Paquetes'],
        headline: ['Todo entregado,', 'en una sola app.'],
        description:
          'Quick Order lleva tu comida en segundos. Verduras frescas a tu puerta y envíos por toda la ciudad.',
      },
      letter: {
        ...EN.hero.letter,
        eyebrow: 'La Promesa RIVO',
        greeting: 'Estimado cliente,',
        greetings: ['Estimado cliente,', 'Estimado cliente,', 'Estimado cliente,', 'Estimado cliente,'],
        stamp: 'Con Cuidado',
        sealing: 'Enviando carta',
        counter: 'Cuidado',
        messages: [
          'Tu pedido se está procesando ahora mismo. Cada plato se sella caliente y se revisa con cuidado hasta tu puerta.',
          'Las verduras frescas y compras diarias se seleccionan a mano y se protegen para llegar impecables.',
          'Desde cajas frágiles hasta carga del hogar, cada paquete se asegura con cuidado y se sigue en vivo.',
          'Tu entrega está en camino — cuidada en cada paso por nuestros repartidores hasta tus manos.',
        ],
      },
    },
    metrics: {
      headingPrefix: 'RIVO en',
      headingAccent: 'cifras',
      labels: ['Socios y clientes', 'Pedidos rápidos', 'Reseña de clientes', 'Cocinas y tiendas', 'Dubái · Omán · UK · SG'],
    },
    about: {
      ...EN.about,
      pill: 'NOSOTROS',
      words: ['Una', 'sola', 'app.', 'Pide', 'en', 'un', 'toque,', 'paga', 'en', 'línea', 'y', 'sigue', 'cada', 'entrega', 'en', 'vivo', 'en', 'el', 'mapa.'],
      pendulum: {
        ...EN.about.pendulum,
        tagline: 'Comida, mercado fresco y paquetes — en Dubái, Omán, Reino Unido y Singapur.',
        ctaLabel: 'Explorar RIVO',
      },
    },
    closing: { ...EN.closing, heading: 'Preguntas frecuentes' },
    faq: {
      ...EN.faq,
      headline: 'Preguntas,\nresueltas',
      intro: 'Todo sobre Quick Order, mercado fresco, paquetes y ganancias transparentes en Dubái, Omán, Reino Unido y Singapur.',
      searchLabel: 'Buscar en las respuestas',
      contactPrompt: '¿Aún tienes dudas?',
      contactLabel: 'Descargar RIVO',
    },
    footer: {
      ...EN.footer,
      status: 'Todos los centros activos · Dubái, Omán, UK y Singapur',
      newsletterButton: 'Suscribirse',
      newsletterDone: 'Suscrito',
    },
  },
  fr: {
    ...EN,
    hero: {
      ...EN.hero,
      navStatus: { label: 'Global', detail: 'DXB · OM · UK · SG' },
      navLinks: {
        left: [
          { label: 'Express', href: '#top', active: true },
          { label: 'Services', href: '#about' },
        ],
        right: [
          { label: 'Partenaires', href: '#about' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      navCta: { label: 'Télécharger', href: '#faq' },
      intro: {
        roles: ['Repas', 'Épicerie', 'Colis'],
        headline: ['Tout livré,', 'dans une seule app.'],
        description:
          'Quick Order livre vos repas en secondes. Légumes frais à votre porte et colis à travers la ville.',
      },
      letter: {
        ...EN.hero.letter,
        eyebrow: 'La Promesse RIVO',
        greeting: 'Cher client,',
        greetings: ['Cher client,', 'Cher client,', 'Cher client,', 'Cher client,'],
        stamp: 'Soin Garanti',
        sealing: 'Envoi avec soin',
        counter: 'Suivi',
        messages: [
          'Votre commande est en cours de préparation. Chaque plat est scellé chaud et vérifié avec attention.',
          'Légumes frais et courses du quotidien sont sélectionnés à la main et protégés jusqu’à chez vous.',
          'Des colis fragiles aux meubles encombrants, chaque envoi est sécurisé et suivi en direct sur la carte.',
          'Votre livraison est en route — manipulée avec soin à chaque étape par nos livreurs formés.',
        ],
      },
    },
    metrics: {
      headingPrefix: 'RIVO en',
      headingAccent: 'chiffres',
      labels: ['Partenaires & clients', 'Commandes livrées', 'Avis clients', 'Cuisines & boutiques', 'Dubaï · Oman · UK · SG'],
    },
    about: {
      ...EN.about,
      pill: 'À PROPOS',
      words: ['Une', 'application', 'simple.', 'Commandez', 'en', 'un', 'geste,', 'payez', 'en', 'ligne', 'et', 'suivez', 'chaque', 'livraison', 'en', 'direct.'],
      pendulum: {
        ...EN.about.pendulum,
        tagline: 'Repas, produits frais et colis — à Dubaï, Oman, au Royaume-Uni et à Singapour.',
        ctaLabel: 'Découvrir RIVO',
      },
    },
    closing: { ...EN.closing, heading: 'Vos questions, nos réponses' },
    faq: {
      ...EN.faq,
      headline: 'Questions,\nréponses',
      intro: 'Tout savoir sur Quick Order, les courses fraîches, les colis et les revenus partenaires à Dubaï, Oman, au Royaume-Uni et à Singapour.',
      searchLabel: 'Rechercher dans la FAQ',
      contactPrompt: 'Encore une question ?',
      contactLabel: 'Télécharger RIVO',
    },
    footer: {
      ...EN.footer,
      status: 'Tous les hubs actifs · Dubaï, Oman, UK & Singapour',
      newsletterButton: 'S’abonner',
      newsletterDone: 'Abonné',
    },
  },
  it: {
    ...EN,
    hero: {
      ...EN.hero,
      navStatus: { label: 'Globale', detail: 'DXB · OM · UK · SG' },
      navLinks: {
        left: [
          { label: 'Rapido', href: '#top', active: true },
          { label: 'Servizi', href: '#about' },
        ],
        right: [
          { label: 'Partner', href: '#about' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      navCta: { label: 'Scarica l’app', href: '#faq' },
      intro: {
        roles: ['Cibo', 'Spesa', 'Pacchi'],
        headline: ['Tutto consegnato,', 'in una sola app.'],
        description:
          'Quick Order porta il tuo pasto in secondi. Verdura fresca a casa e pacchi in tutta la città.',
      },
      letter: {
        ...EN.hero.letter,
        eyebrow: 'La Promessa RIVO',
        greeting: 'Gentile cliente,',
        greetings: ['Gentile cliente,', 'Gentile cliente,', 'Gentile cliente,', 'Gentile cliente,'],
        stamp: 'Con Cura',
        sealing: 'Invio sicuro',
        counter: 'Cura Ordine',
        messages: [
          'Il tuo ordine è in lavorazione ora. Ogni piatto è sigillato caldo e controllato con cura fino a casa.',
          'Verdura fresca e spesa quotidiana vengono scelte a mano e protette per arrivare freschissime.',
          'Dai pacchi fragili ai carichi di casa, ogni spedizione è fissata in sicurezza e tracciata dal vivo.',
          'La tua consegna è in viaggio — gestita con sicurezza e attenzione in ogni fase dai nostri corrieri.',
        ],
      },
    },
    metrics: {
      headingPrefix: 'RIVO in',
      headingAccent: 'numeri',
      labels: ['Partner e clienti', 'Ordini consegnati', 'Recensioni clienti', 'Cucine e negozi', 'Dubai · Oman · UK · SG'],
    },
    about: {
      ...EN.about,
      pill: 'CHI SIAMO',
      words: ['Una', 'semplice', 'app.', 'Ordina', 'con', 'un', 'tocco,', 'paga', 'online', 'e', 'segui', 'ogni', 'consegna', 'live', 'sulla', 'mappa.'],
      pendulum: {
        ...EN.about.pendulum,
        tagline: 'Cibo, spesa fresca e pacchi — tra Dubai, Oman, Regno Unito e Singapore.',
        ctaLabel: 'Scopri RIVO',
      },
    },
    closing: { ...EN.closing, heading: 'Domande e risposte' },
    faq: {
      ...EN.faq,
      headline: 'Domande,\nrisposte',
      intro: 'Tutto su Quick Order, spesa fresca, pacchi e guadagni trasparenti tra Dubai, Oman, Regno Unito e Singapore.',
      searchLabel: 'Cerca nelle risposte',
      contactPrompt: 'Hai altre domande?',
      contactLabel: 'Scarica RIVO',
    },
    footer: {
      ...EN.footer,
      status: 'Tutti gli hub attivi · Dubai, Oman, UK e Singapore',
      newsletterButton: 'Iscriviti',
      newsletterDone: 'Iscritto',
    },
  },
}

interface LanguageContextValue {
  lang: LanguageCode
  setLang: (code: LanguageCode) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: EN,
})

const STORAGE_KEY = 'rivo_lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null
    return saved && saved in TRANSLATIONS ? saved : 'en'
  })

  const setLang = (code: LanguageCode) => {
    setLangState(code)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, code)
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
