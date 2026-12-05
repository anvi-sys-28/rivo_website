import { useRef } from 'react';
import '../styles/category-scroll.css';

// 20 food items across 2 rows of 10 — using all dish image variants
const FOOD_ROW1 = [
  { label: 'Biryani',       src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym.webp' },
  { label: 'Roti',          src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv.webp' },
  { label: 'Fried Chicken', src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.webp' },
  { label: 'Rice Bowl',     src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx.webp' },
  { label: 'Pasta',         src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx.webp' },
  { label: 'Burger',        src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.webp' },
  { label: 'Biryani Mix',   src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (1).webp' },
  { label: 'Roti Plate',    src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (1).webp' },
  { label: 'Crispy Chicken',src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).webp' },
  { label: 'Noodle Bowl',   src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (1).webp' },
];

const FOOD_ROW2 = [
  { label: 'Spiced Pasta',  src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (1).webp' },
  { label: 'Double Burger', src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).webp' },
  { label: 'Yemeni Biryani',src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (2).webp' },
  { label: 'Tandoor Roti',  src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (2).webp' },
  { label: 'KFC Style',     src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (2).webp' },
  { label: 'Curd Rice',     src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (2).webp' },
  { label: 'Penne',         src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (2).webp' },
  { label: 'Zinger',        src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (2).webp' },
  { label: 'Mandi',         src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (3).webp' },
  { label: 'Parotta',       src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (3).webp' },
];

const VEGGIE_ITEMS = [
  { label: 'Fresh Vegetables',       src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul.webp' },
  { label: 'Broccoli & Spinach',     src: '/fresh/Gemini_Generated_Image_9teua29teua29teu.webp' },
  { label: 'Root Vegetables',        src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo.webp' },
  { label: 'Herbs & Greens',         src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9.webp' },
  { label: 'Leafy Greens',           src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul (1).webp' },
  { label: 'Garden Mix',             src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (1).webp' },
  { label: 'Potatoes & Onions',      src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).webp' },
  { label: 'Curry Leaves',           src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (1).webp' },
  { label: 'Tomatoes & Peppers',     src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul (2).webp' },
  { label: 'Seasonal Veg',           src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (2).webp' },
];

const CARGO_ITEMS = [
  { label: 'Sofas & Living Room',    src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e.webp' },
  { label: 'Appliances',             src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.webp' },
  { label: 'Moving Boxes & Packing', src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9.webp' },
  { label: 'Sofas & Furniture',      src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (1).webp' },
  { label: 'Large Appliances',       src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (1).webp' },
  { label: 'Cartons & Boxes',        src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (1).webp' },
  { label: 'Bedroom Set',            src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).webp' },
  { label: 'Electronics',            src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (2).webp' },
  { label: 'Freight Pallets',        src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (2).webp' },
  { label: 'Office Goods',           src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (3).webp' },
];

function FoodSection() {
  return (
    <div className="cs-section">
      <div className="cs-section-header">
        <h3 className="cs-section-title">Order our best food options</h3>
        <div className="cs-section-arrows">
          <button type="button" className="cs-arrow" aria-label="Previous">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" className="cs-arrow" aria-label="Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      <div className="cs-food-grid">
        {[...FOOD_ROW1, ...FOOD_ROW2].map((item, i) => (
          <div key={i} className="cs-food-item">
            <div className="cs-food-plate">
              <img src={item.src} alt={item.label} className="cs-food-img" loading="lazy" />
            </div>
            <span className="cs-food-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScrollSection({ title, items, variant }) {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 700, behavior: 'smooth' });

  return (
    <div className="cs-section">
      <div className="cs-section-header">
        <h3 className="cs-section-title">{title}</h3>
        <div className="cs-section-arrows">
          <button type="button" className="cs-arrow" onClick={() => scroll(-1)} aria-label="Previous">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" className="cs-arrow" onClick={() => scroll(1)} aria-label="Next">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      <div className="cs-scroll-track" ref={ref}>
        {items.map((item, i) => (
          <div key={i} className={`cs-scroll-item cs-scroll-item--${variant}`}>
            <div className={`cs-scroll-img-wrap cs-scroll-img-wrap--${variant}`}>
              <img src={item.src} alt={item.label} className="cs-scroll-img" loading="lazy" />
            </div>
            <span className="cs-scroll-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RivoCategoryScroll() {
  return (
    <div className="cs-wrap">
      <FoodSection />
      <ScrollSection
        title="Shop fresh vegetables on RIVO"
        items={VEGGIE_ITEMS}
        variant="veg"
      />
      <ScrollSection
        title="Move parcels & cargo with RIVO"
        items={CARGO_ITEMS}
        variant="cargo"
      />
    </div>
  );
}
