import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import '../styles/showcase.css';

// SVG emoji-style illustrations for each item
const ITEM_DATA = {
  // Cargo
  sofa: {
    label: 'Sofa',
    emoji: '🛋️',
    color: '#c8a882',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="10" y="40" width="100" height="30" rx="8" fill="#8B6914"/>
      <rect x="10" y="30" width="20" height="40" rx="6" fill="#A07820"/>
      <rect x="90" y="30" width="20" height="40" rx="6" fill="#A07820"/>
      <rect x="20" y="25" width="80" height="20" rx="6" fill="#B8912A"/>
      <rect x="15" y="65" width="10" height="8" rx="2" fill="#6B4F0F"/>
      <rect x="95" y="65" width="10" height="8" rx="2" fill="#6B4F0F"/>
    </svg>`
  },
  tv: {
    label: 'TV',
    emoji: '📺',
    color: '#1a1a2e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="10" y="10" width="100" height="55" rx="6" fill="#2d2d2d"/>
      <rect x="15" y="15" width="90" height="45" rx="4" fill="#1a1aff" opacity="0.3"/>
      <rect x="15" y="15" width="90" height="45" rx="4" fill="url(#screen)"/>
      <rect x="45" y="65" width="30" height="8" rx="3" fill="#3d3d3d"/>
      <rect x="35" y="70" width="50" height="4" rx="2" fill="#2d2d2d"/>
      <defs>
        <linearGradient id="screen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0d47a1"/>
          <stop offset="100%" style="stop-color:#1565c0"/>
        </linearGradient>
      </defs>
    </svg>`
  },
  bike: {
    label: 'Bike',
    emoji: '🏍️',
    color: '#c62828',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <circle cx="30" cy="55" r="20" fill="none" stroke="#888" stroke-width="4"/>
      <circle cx="90" cy="55" r="20" fill="none" stroke="#888" stroke-width="4"/>
      <circle cx="30" cy="55" r="6" fill="#555"/>
      <circle cx="90" cy="55" r="6" fill="#555"/>
      <line x1="30" y1="55" x2="60" y2="30" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>
      <line x1="90" y1="55" x2="60" y2="30" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="30" x2="40" y2="55" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>
      <rect x="55" y="20" width="20" height="12" rx="4" fill="#ff1744"/>
      <line x1="75" y1="26" x2="90" y2="20" stroke="#888" stroke-width="2.5"/>
    </svg>`
  },
  car: {
    label: 'Car',
    emoji: '🚗',
    color: '#1565c0',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="8" y="40" width="104" height="28" rx="8" fill="#1565c0"/>
      <path d="M25 40 L35 20 L85 20 L95 40 Z" fill="#1976d2"/>
      <rect x="37" y="23" width="20" height="14" rx="3" fill="#b3e5fc" opacity="0.9"/>
      <rect x="63" y="23" width="20" height="14" rx="3" fill="#b3e5fc" opacity="0.9"/>
      <circle cx="30" cy="68" r="10" fill="#333"/>
      <circle cx="30" cy="68" r="5" fill="#888"/>
      <circle cx="90" cy="68" r="10" fill="#333"/>
      <circle cx="90" cy="68" r="5" fill="#888"/>
    </svg>`
  },
  bed: {
    label: 'Bed',
    emoji: '🛏️',
    color: '#6a1b9a',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="10" y="50" width="100" height="20" rx="4" fill="#795548"/>
      <rect x="10" y="30" width="20" height="40" rx="4" fill="#6d4c41"/>
      <rect x="10" y="40" width="100" height="15" rx="4" fill="#f5f5f5"/>
      <rect x="15" y="35" width="38" height="15" rx="6" fill="#e8d5b7"/>
      <rect x="57" y="35" width="38" height="15" rx="6" fill="#e8d5b7"/>
      <rect x="15" y="60" width="8" height="12" rx="2" fill="#5d4037"/>
      <rect x="97" y="60" width="8" height="12" rx="2" fill="#5d4037"/>
    </svg>`
  },
  // Food
  'chicken-biryani': {
    label: 'Chicken Biryani',
    emoji: '🍛',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="60" rx="50" ry="15" fill="#b7791f"/>
      <ellipse cx="60" cy="45" rx="45" ry="20" fill="#d4a017"/>
      <ellipse cx="60" cy="42" rx="42" ry="18" fill="#e8b84b"/>
      <ellipse cx="60" cy="40" rx="38" ry="15" fill="#f0c060"/>
      <circle cx="45" cy="38" r="5" fill="#c17d1a" opacity="0.8"/>
      <circle cx="60" cy="35" r="4" fill="#c17d1a" opacity="0.7"/>
      <circle cx="75" cy="38" r="5" fill="#c17d1a" opacity="0.8"/>
      <ellipse cx="60" cy="38" rx="20" ry="8" fill="#e0a030" opacity="0.5"/>
    </svg>`
  },
  roti: {
    label: 'Roti',
    emoji: '🫓',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="45" rx="45" ry="30" fill="#d4a853"/>
      <ellipse cx="60" cy="45" rx="42" ry="27" fill="#e8c06a"/>
      <ellipse cx="55" cy="40" rx="20" ry="12" fill="#c8972e" opacity="0.4"/>
      <ellipse cx="68" cy="52" rx="15" ry="8" fill="#c8972e" opacity="0.3"/>
      <ellipse cx="45" cy="50" rx="12" ry="7" fill="#c8972e" opacity="0.35"/>
    </svg>`
  },
  'curd-rice': {
    label: 'Curd Rice',
    emoji: '🍚',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="58" rx="48" ry="14" fill="#c8a080"/>
      <ellipse cx="60" cy="45" rx="45" ry="22" fill="#f0e8d8"/>
      <ellipse cx="60" cy="42" rx="40" ry="18" fill="#fff8f0"/>
      <circle cx="48" cy="40" r="3" fill="#ff6b35" opacity="0.7"/>
      <circle cx="62" cy="38" r="2" fill="#2d7a2d" opacity="0.8"/>
      <circle cx="72" cy="43" r="3" fill="#ff6b35" opacity="0.7"/>
      <circle cx="55" cy="47" r="2" fill="#2d7a2d" opacity="0.8"/>
    </svg>`
  },
  'yeman-biryani': {
    label: 'Yemeni Biryani',
    emoji: '🍲',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="62" rx="50" ry="12" fill="#8b4513"/>
      <ellipse cx="60" cy="48" rx="47" ry="22" fill="#a0522d"/>
      <ellipse cx="60" cy="44" rx="43" ry="20" fill="#cd853f"/>
      <ellipse cx="60" cy="40" rx="38" ry="17" fill="#daa520"/>
      <circle cx="50" cy="38" r="6" fill="#8b2500" opacity="0.8"/>
      <circle cx="65" cy="36" r="5" fill="#8b2500" opacity="0.7"/>
      <circle cx="72" cy="43" r="4" fill="#228b22" opacity="0.6"/>
    </svg>`
  },
  milkshakes: {
    label: 'Milkshakes',
    emoji: '🥤',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="40" y="20" width="40" height="52" rx="8" fill="#ff9eb5"/>
      <rect x="40" y="20" width="40" height="52" rx="8" fill="url(#shake)"/>
      <ellipse cx="60" cy="20" rx="20" ry="6" fill="#ffb3c8"/>
      <ellipse cx="60" cy="18" rx="18" ry="10" fill="#fff0f5" opacity="0.9"/>
      <rect x="57" y="8" width="6" height="20" rx="3" fill="#fff" opacity="0.8"/>
      <defs>
        <linearGradient id="shake" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#ff9eb5"/>
          <stop offset="100%" style="stop-color:#ff6b9d"/>
        </linearGradient>
      </defs>
    </svg>`
  },
  coffee: {
    label: 'Coffee',
    emoji: '☕',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <rect x="30" y="30" width="50" height="40" rx="4" fill="#6d4c2a"/>
      <rect x="30" y="30" width="50" height="40" rx="4" fill="url(#coffee)"/>
      <ellipse cx="55" cy="30" rx="25" ry="8" fill="#c8a97e"/>
      <ellipse cx="55" cy="28" rx="22" ry="6" fill="#3e1f00" opacity="0.8"/>
      <path d="M80 42 Q95 42 95 52 Q95 62 80 62" stroke="#6d4c2a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M45 20 Q48 14 45 10" stroke="#c8a97e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M55 18 Q58 12 55 8" stroke="#c8a97e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <defs>
        <linearGradient id="coffee" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#8b6035"/>
          <stop offset="100%" style="stop-color:#4a2c10"/>
        </linearGradient>
      </defs>
    </svg>`
  },
  burger: {
    label: 'Burger',
    emoji: '🍔',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="25" rx="40" ry="18" fill="#d4850a"/>
      <ellipse cx="60" cy="22" rx="38" ry="16" fill="#e69a20"/>
      <rect x="20" y="38" width="80" height="8" rx="2" fill="#ff6b35"/>
      <rect x="20" y="44" width="80" height="6" rx="2" fill="#f0f0f0" opacity="0.9"/>
      <rect x="20" y="48" width="80" height="8" rx="2" fill="#c62828"/>
      <ellipse cx="60" cy="62" rx="40" ry="12" fill="#c8720a"/>
      <ellipse cx="60" cy="60" rx="38" ry="10" fill="#d4850a"/>
    </svg>`
  },
  kfc: {
    label: 'KFC',
    emoji: '🍗',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="68" rx="40" ry="8" fill="#8b4513" opacity="0.3"/>
      <path d="M60 15 Q35 20 25 50 Q30 65 60 68 Q90 65 95 50 Q85 20 60 15 Z" fill="#c8650a"/>
      <path d="M60 18 Q38 23 28 50 Q33 62 60 65 Q87 62 92 50 Q82 23 60 18 Z" fill="#e07820"/>
      <path d="M60 20 Q42 25 33 50 Q38 60 60 63 Q82 60 87 50 Q78 25 60 20 Z" fill="#f0952a"/>
      <circle cx="48" cy="40" r="4" fill="#c8450a" opacity="0.7"/>
      <circle cx="60" cy="35" r="3" fill="#c8450a" opacity="0.6"/>
      <circle cx="72" cy="42" r="4" fill="#c8450a" opacity="0.7"/>
    </svg>`
  },
  'french-fries': {
    label: 'French Fries',
    emoji: '🍟',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <path d="M35 65 L40 25 L50 25 L48 65 Z" fill="#f5c518"/>
      <path d="M45 65 L48 20 L58 20 L57 65 Z" fill="#f5c518"/>
      <path d="M55 65 L57 22 L67 22 L67 65 Z" fill="#f5c518"/>
      <path d="M63 65 L65 25 L75 25 L78 65 Z" fill="#f5c518"/>
      <path d="M73 65 L73 30 L83 30 L84 65 Z" fill="#f5c518"/>
      <rect x="30" y="55" width="60" height="20" rx="5" fill="#c0392b"/>
      <text x="60" y="69" text-anchor="middle" font-size="10" font-weight="bold" fill="white" font-family="Arial">RIVO</text>
    </svg>`
  },
  // Vegetables
  carrot: {
    label: 'Carrot',
    emoji: '🥕',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <path d="M60 70 Q35 50 40 25 Q50 10 60 15 Q70 10 80 25 Q85 50 60 70 Z" fill="#ff6b2b"/>
      <path d="M60 15 Q62 5 58 5 Q54 5 50 10 Q46 15 54 15" fill="#2d8a2d"/>
      <path d="M60 15 Q68 5 72 8 Q76 12 70 18" fill="#2d8a2d"/>
      <path d="M60 15 Q55 2 52 5 Q48 8 55 16" fill="#3a9a3a"/>
      <ellipse cx="55" cy="40" rx="3" ry="8" fill="#ff8c50" opacity="0.4" transform="rotate(-10 55 40)"/>
    </svg>`
  },
  tomato: {
    label: 'Tomato',
    emoji: '🍅',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <circle cx="60" cy="50" r="28" fill="#e53935"/>
      <circle cx="60" cy="50" r="25" fill="#ef5350"/>
      <ellipse cx="52" cy="38" rx="6" ry="10" fill="#ff7043" opacity="0.4" transform="rotate(-20 52 38)"/>
      <path d="M56 22 Q58 12 60 22" stroke="#2e7d32" stroke-width="3" fill="none"/>
      <path d="M60 22 Q66 14 68 22" stroke="#2e7d32" stroke-width="2.5" fill="none"/>
      <path d="M60 22 Q54 15 52 22" stroke="#2e7d32" stroke-width="2.5" fill="none"/>
      <circle cx="60" cy="22" r="3" fill="#388e3c"/>
    </svg>`
  },
  onion: {
    label: 'Onion',
    emoji: '🧅',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="52" rx="32" ry="22" fill="#c62828"/>
      <ellipse cx="60" cy="48" rx="30" ry="24" fill="#d4423b"/>
      <ellipse cx="60" cy="45" rx="28" ry="22" fill="#e57373"/>
      <path d="M42 48 Q60 30 78 48" stroke="#c62828" stroke-width="2" fill="none" opacity="0.5"/>
      <path d="M45 55 Q60 38 75 55" stroke="#c62828" stroke-width="2" fill="none" opacity="0.4"/>
      <path d="M56 24 L60 10 M60 10 L64 24" stroke="#4caf50" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="24" rx="4" ry="2" fill="#66bb6a"/>
    </svg>`
  },
  'curry-leaves': {
    label: 'Curry Leaves',
    emoji: '🌿',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <path d="M60 70 Q60 40 60 20" stroke="#3a7d2a" stroke-width="3" fill="none"/>
      <ellipse cx="40" cy="45" rx="16" ry="8" fill="#4caf50" transform="rotate(-30 40 45)"/>
      <ellipse cx="38" cy="35" rx="14" ry="7" fill="#66bb6a" transform="rotate(-35 38 35)"/>
      <ellipse cx="80" cy="45" rx="16" ry="8" fill="#4caf50" transform="rotate(30 80 45)"/>
      <ellipse cx="82" cy="35" rx="14" ry="7" fill="#66bb6a" transform="rotate(35 82 35)"/>
      <ellipse cx="45" cy="58" rx="12" ry="6" fill="#388e3c" transform="rotate(-20 45 58)"/>
      <ellipse cx="75" cy="58" rx="12" ry="6" fill="#388e3c" transform="rotate(20 75 58)"/>
      <ellipse cx="55" cy="25" rx="12" ry="6" fill="#81c784" transform="rotate(-10 55 25)"/>
      <ellipse cx="65" cy="25" rx="12" ry="6" fill="#81c784" transform="rotate(10 65 25)"/>
    </svg>`
  },
  brinjal: {
    label: 'Brinjal',
    emoji: '🍆',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="52" rx="28" ry="24" fill="#6a1b9a"/>
      <ellipse cx="60" cy="48" rx="26" ry="22" fill="#7b1fa2"/>
      <ellipse cx="60" cy="45" rx="24" ry="20" fill="#8e24aa"/>
      <ellipse cx="52" cy="38" rx="6" ry="12" fill="#9c27b0" opacity="0.4" transform="rotate(-15 52 38)"/>
      <path d="M60 24 Q62 14 60 10" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 28 Q42 20 44 15" stroke="#388e3c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M70 28 Q78 20 76 15" stroke="#388e3c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="24" r="4" fill="#43a047"/>
    </svg>`
  },
  potato: {
    label: 'Potato',
    emoji: '🥔',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80">
      <ellipse cx="60" cy="48" rx="38" ry="26" fill="#a0784a"/>
      <ellipse cx="60" cy="45" rx="36" ry="24" fill="#b8905c"/>
      <ellipse cx="60" cy="43" rx="34" ry="22" fill="#c8a07a"/>
      <ellipse cx="48" cy="38" rx="5" ry="8" fill="#b8905c" opacity="0.5" transform="rotate(-15 48 38)"/>
      <circle cx="45" cy="42" r="3" fill="#8b6035" opacity="0.6"/>
      <circle cx="62" cy="38" r="2.5" fill="#8b6035" opacity="0.5"/>
      <circle cx="75" cy="50" r="3" fill="#8b6035" opacity="0.6"/>
      <circle cx="50" cy="55" r="2" fill="#8b6035" opacity="0.5"/>
    </svg>`
  }
};

const categories = [
  {
    id: 'cargo',
    title: { en: 'Cargo & Parcels', ar: 'الشحن والطرود' },
    color: '#c8ff00',
    items: [
      { key: 'sofa', label: 'Sofa' },
      { key: 'tv', label: 'TV' },
      { key: 'bike', label: 'Bike' },
      { key: 'car', label: 'Car' },
      { key: 'bed', label: 'Bed' }
    ]
  },
  {
    id: 'food',
    title: { en: 'Food Delivery', ar: 'توصيل الطعام' },
    color: '#ff6b35',
    items: [
      { key: 'chicken-biryani', label: 'Chicken Biryani' },
      { key: 'roti', label: 'Roti' },
      { key: 'curd-rice', label: 'Curd Rice' },
      { key: 'yeman-biryani', label: 'Yemeni Biryani' },
      { key: 'milkshakes', label: 'Milkshakes' },
      { key: 'coffee', label: 'Coffee' },
      { key: 'burger', label: 'Burger' },
      { key: 'kfc', label: 'KFC' },
      { key: 'french-fries', label: 'French Fries' }
    ]
  },
  {
    id: 'vegetables',
    title: { en: 'Fresh Vegetables', ar: 'خضروات طازجة' },
    color: '#4caf50',
    items: [
      { key: 'carrot', label: 'Carrot' },
      { key: 'tomato', label: 'Tomato' },
      { key: 'onion', label: 'Onion' },
      { key: 'curry-leaves', label: 'Curry Leaves' },
      { key: 'brinjal', label: 'Brinjal' },
      { key: 'potato', label: 'Potato' }
    ]
  }
];

function SvgItem({ itemKey }) {
  const data = ITEM_DATA[itemKey];
  if (!data) return null;
  return (
    <div
      style={{ width: '100%', height: '100%' }}
      dangerouslySetInnerHTML={{ __html: data.svg }}
    />
  );
}

function ShowcaseCard({ category }) {
  const { lang } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % category.items.length);
        setFade(true);
      }, 300);
    }, 2200);
    return () => clearInterval(interval);
  }, [category.items.length]);

  const currentItem = category.items[currentIndex];

  return (
    <div className="showcase-card" style={{ '--accent': category.color }}>
      <div className="showcase-card-top">
        <div
          className="showcase-image-box"
          style={{
            opacity: fade ? 1 : 0,
            transition: 'opacity 0.3s ease'
          }}
        >
          <SvgItem itemKey={currentItem.key} />
        </div>
        <p className="showcase-item-name">{currentItem.label}</p>
      </div>
      <div className="showcase-card-bottom">
        <h3 className="showcase-cat-title" style={{ color: category.color }}>
          {category.title[lang] || category.title.en}
        </h3>
        <div className="showcase-dots">
          {category.items.map((_, i) => (
            <span
              key={i}
              className="showcase-dot"
              style={{
                background: i === currentIndex ? category.color : 'rgba(255,255,255,0.2)',
                transform: i === currentIndex ? 'scale(1.3)' : 'scale(1)'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RivoShowcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="showcase-container">
        <div className="showcase-header">
          <h2 className="showcase-title">What We Deliver</h2>
          <p className="showcase-subtitle">Food, groceries, and cargo — one app, all UAE</p>
        </div>
        <div className="showcase-grid">
          {categories.map((cat) => (
            <ShowcaseCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
