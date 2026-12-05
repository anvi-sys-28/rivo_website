import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useAppModal } from './RivoAppModal';

interface CatalogItem {
  label: string;
  src: string;
}

const DISH_ITEMS: CatalogItem[] = [
  // Col 1
  { label: 'Pasta', src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.webp' },
  { label: 'Shawarma', src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (1).webp' },
  // Col 2
  { label: 'Dosa', src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).webp' },
  { label: 'Ramen', src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (1).webp' },
  // Col 3
  { label: 'Pure Veg', src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (2).webp' },
  { label: 'Salad', src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym.webp' },
  // Col 4
  { label: 'Uthappam', src: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (3).webp' },
  { label: 'Pancakes', src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (3).webp' },
  // Col 5
  { label: 'Burgers', src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.webp' },
  { label: 'Ice Cream', src: '/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (2).webp' },
  // Col 6
  { label: 'Pizzas', src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).webp' },
  { label: 'Tacos', src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (3).webp' },
  // Col 7
  { label: 'Fried Chicken', src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (2).webp' },
  { label: 'Sushi', src: '/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (2).webp' },
  // Col 8
  { label: 'Sandwiches', src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx.webp' },
  { label: 'Poke Bowl', src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (1).webp' },
  // Col 9
  { label: 'Iced Coffee', src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (3).webp' },
  { label: 'Cheesecake', src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (2).webp' },
  // Col 10
  { label: 'Grilled Salmon', src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx.webp' },
  { label: 'Waffles', src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (2).webp' },
  // Col 11 (scrolls in)
  { label: 'Steak Grill', src: '/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv.webp' },
  { label: 'BBQ Ribs', src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (1).webp' },
  // Col 12 (scrolls in)
  { label: 'Brownie', src: '/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (3).webp' },
  { label: 'Acai Bowl', src: '/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (3).webp' },
];

const FRESH_ITEMS: CatalogItem[] = [
  { label: 'Fresh Vegetables', src: '/fresh/Gemini_Generated_Image_9teua29teua29teu.webp' },
  { label: 'Broccoli and Spinach', src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (1).webp' },
  { label: 'Tomatoes and Peppers', src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (2).webp' },
  { label: 'Potatoes and Onions', src: '/fresh/Gemini_Generated_Image_9teua29teua29teu (3).webp' },
  { label: 'Bok Choy and Cabbage', src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo.webp' },
  { label: 'Avocados and Radish', src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).webp' },
  { label: 'Artichokes and Fennel', src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (2).webp' },
  { label: 'Kale, Basil and Chard', src: '/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (3).webp' },
  { label: 'Zucchini and Green Beans', src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9.webp' },
  { label: 'Eggplant and Garlic', src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (1).webp' },
  { label: 'Sweet Corn and Yams', src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (2).webp' },
  { label: 'Lettuce and Asparagus', src: '/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (3).webp' },
  { label: 'Pumpkin and Ginger', src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul.webp' },
  { label: 'Celery and Leeks', src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul (1).webp' },
  { label: 'Radish and Beetroot', src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul (2).webp' },
  { label: 'Chillies and Peppers', src: '/fresh/Gemini_Generated_Image_76ulei76ulei76ul (3).webp' },
];

const CARGO_ITEMS: CatalogItem[] = [
  { label: 'Sofas and Living Room', src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.webp' },
  { label: 'Beds and Mattresses', src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (1).webp' },
  { label: 'Moving Boxes & Packing', src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).webp' },
  { label: 'TVs and Washers', src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (3).webp' },
  { label: 'Fridges and Appliances', src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e.webp' },
  { label: 'Dining Tables & Chairs', src: '/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (3).webp' },
  { label: 'Office Desks & Chairs', src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9.webp' },
  { label: 'Motorcycles & Bikes', src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (1).webp' },
  { label: 'Cars and Vehicles', src: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (2).webp' },
  { label: 'Gym and Treadmills', src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (1).webp' },
  { label: 'Musical Instruments', src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (2).webp' },
  { label: 'Commercial Pallets', src: '/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (3).webp' },
];

function useHorizontalScroll() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollByDirection = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  return { trackRef, canPrev, canNext, syncScrollState, scrollByDirection };
}

function SectionHeader({
  title,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  title: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="rivo-cat-header">
      <h3 className="rivo-cat-title">{title}</h3>
      <div className="rivo-cat-arrows">
        <button
          type="button"
          className="rivo-cat-arrow-btn"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label={`Scroll ${title} left`}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="rivo-cat-arrow-btn"
          onClick={onNext}
          disabled={!canNext}
          aria-label={`Scroll ${title} right`}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function CardCarouselSection({
  title,
  items,
}: {
  title: string;
  items: CatalogItem[];
}) {
  const { trackRef, canPrev, canNext, syncScrollState, scrollByDirection } =
    useHorizontalScroll();

  return (
    <div className="rivo-cat-section">
      <SectionHeader
        title={title}
        canPrev={canPrev}
        canNext={canNext}
        onPrev={() => scrollByDirection(-1)}
        onNext={() => scrollByDirection(1)}
      />
      <div
        ref={trackRef}
        className="rivo-card-track"
        onScroll={syncScrollState}
      >
        {items.map((item) => (
          <div className="rivo-card-item" key={item.src}>
            <div className="rivo-card-box">
              <img
                src={encodeURI(item.src)}
                alt={item.label}
                className="rivo-card-img"
                loading="lazy"
              />
            </div>
            <span className="rivo-card-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlurredQrSvg() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="rivo-qr-svg"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect width="100" height="100" fill="#ffffff" />
      {/* Finder patterns */}
      <path
        fill="#0b0c0e"
        d="M6 6h26v26H6zm4 4v18h18V10zm4 4h10v10H14zM68 6h26v26H68zm4 4v18h18V10zm4 4h10v10H76zM6 68h26v26H6zm4 4v18h18V72zm4 4h10v10H14z"
      />
      {/* Data modules */}
      <path
        fill="#0b0c0e"
        d="M38 8h6v6h-6zm10 0h6v12h-6zm10 6h6v6h-6zM38 20h12v6H38zm16 4h6v8h-6zM8 38h10v6H8zm14 0h8v10h-8zm14 2h8v6h-8zm14-2h10v6H50zm16 0h10v8H66zm16 2h12v6H82zM12 50h12v6H12zm18 0h10v10H30zm16 4h12v6H46zm18-2h8v10h-8zm14 2h12v6H78zM38 64h8v8h-8zm12 2h10v6H50zm16-2h10v10H66zm16 4h10v6H82zM38 78h10v6H38zm14 0h8v12h-8zm12 2h12v6H64zm16 2h10v8H80zM40 88h6v6h-6zm20 0h10v6H60z"
      />
    </svg>
  );
}

function RivoAppBanner() {
  const { openAppModal } = useAppModal();

  return (
    <div
      className="rivo-app-banner"
      role="button"
      tabIndex={0}
      aria-label="Get the RIVO App"
      onClick={openAppModal}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAppModal();
        }
      }}
    >
      <div className="rivo-app-left">
        <div className="rivo-app-brand">
          <img
            src="/a.webp"
            alt="RIVO"
            className="rivo-app-logo"
          />
        </div>

        <h3 className="rivo-app-heading">Get the RIVO App now!</h3>
        <p className="rivo-app-sub">
          For best offers and discounts curated specially for you.
        </p>
      </div>

      <div className="rivo-app-right">
        <img
          src={encodeURI('/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (2).webp')}
          alt=""
          aria-hidden="true"
          className="rivo-float-item rivo-float-top-left"
        />
        <img
          src="/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.webp"
          alt=""
          aria-hidden="true"
          className="rivo-float-item rivo-float-bottom-left"
        />
        <img
          src="/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx.webp"
          alt=""
          aria-hidden="true"
          className="rivo-float-item rivo-float-top-right"
        />
        <img
          src="/fresh/Gemini_Generated_Image_9teua29teua29teu.webp"
          alt=""
          aria-hidden="true"
          className="rivo-float-item rivo-float-bottom-right"
        />

        <div className="rivo-phone-frame">
          <div className="rivo-phone-screen">
            <div className="rivo-phone-notch" aria-hidden="true" />
            <div className="rivo-qr-box">
              <BlurredQrSvg />
              <span className="rivo-qr-badge">Coming Soon</span>
            </div>
            <span className="rivo-qr-caption">Coming Soon</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RivoCatalogShowcase() {
  const dishScroll = useHorizontalScroll();

  return (
    <div className="rivo-catalog-band">
      <div className="rivo-catalog-inner">
        {/* 1. Dishes — 2-row circular plate layout matching reference top */}
        <div className="rivo-cat-section">
          <SectionHeader
            title="Order our best food options"
            canPrev={dishScroll.canPrev}
            canNext={dishScroll.canNext}
            onPrev={() => dishScroll.scrollByDirection(-1)}
            onNext={() => dishScroll.scrollByDirection(1)}
          />
          <div
            ref={dishScroll.trackRef}
            className="rivo-dish-track"
            onScroll={dishScroll.syncScrollState}
          >
            {DISH_ITEMS.map((item) => (
              <div className="rivo-dish-item" key={item.src}>
                <div className="rivo-dish-img-wrap">
                  <img
                    src={encodeURI(item.src)}
                    alt={item.label}
                    className="rivo-dish-img"
                    loading="lazy"
                  />
                </div>
                <span className="rivo-dish-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Fresh Vegetables — rounded card row matching reference bottom */}
        <CardCarouselSection
          title="Shop fresh vegetables on RIVO"
          items={FRESH_ITEMS}
        />

        {/* 3. Cargo & Moving — rounded card row matching reference bottom */}
        <CardCarouselSection
          title="Move parcels & cargo with RIVO"
          items={CARGO_ITEMS}
        />

        {/* 4. Dark App Download Banner — matching reference banner with blurred QR + Coming Soon */}
        <RivoAppBanner />
      </div>
    </div>
  );
}
