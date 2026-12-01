import { useEffect } from "react";
import { initEffects, initFaq } from "./effects.js";

const ASTERISK_PATH =
  "M12 2.4c1.9 0 3.5 1.6 3.5 3.5 0 2.6-3.5 6.6-3.5 6.6s-3.5-4-3.5-6.6c0-1.9 1.6-3.5 3.5-3.5z";

function AsteriskPaths({ fill, rotationBase = 0 }) {
  return (
    <>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d={ASTERISK_PATH}
          fill={fill}
          transform={`rotate(${deg + rotationBase} 12 12)`}
        />
      ))}
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      {/* 1. wires */}
      <svg className="wires" viewBox="0 0 1432 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="wire-group">
          <path className="wire" d="M0 262 H124 Q140 262 140 278 V428 Q140 444 156 444 H296" />
          <path className="wire" d="M0 318 H280 Q296 318 296 334 V860" />
          <path className="wire" d="M0 500 H70 Q86 500 86 484 V468 Q86 452 102 452 H1136" />
          <path className="wire" d="M0 556 H98 Q114 556 114 540 V526 Q114 510 130 510 H1284 Q1300 510 1300 526 V548 Q1300 564 1316 564 H1432" />
          <path className="wire" d="M0 618 H120" />
          <path className="wire" d="M140 606 V572 Q140 556 156 556 H1264 Q1280 556 1280 572 V606 Q1280 622 1296 622 H1432" />
          <path className="wire" d="M1432 262 H1306 Q1290 262 1290 278 V428 Q1290 444 1274 444 H1136" />
          <path className="wire" d="M1432 318 H1168 Q1152 318 1152 334 V860" />
          <path className="wire" d="M1340 452 V484 Q1340 500 1356 500 H1432" />
        </g>
        <g className="pulse-group">
          <path className="pulse pulse-1" pathLength={1000} d="M0 262 H124 Q140 262 140 278 V428 Q140 444 156 444 H296" />
          <path className="pulse pulse-2" pathLength={1000} d="M0 500 H70 Q86 500 86 484 V468 Q86 452 102 452 H1136" />
          <path className="pulse pulse-3" pathLength={1000} d="M0 556 H98 Q114 556 114 540 V526 Q114 510 130 510 H1284 Q1300 510 1300 526 V548 Q1300 564 1316 564 H1432" />
          <path className="pulse pulse-4" pathLength={1000} d="M1432 262 H1306 Q1290 262 1290 278 V428 Q1290 444 1274 444 H1136" />
        </g>
      </svg>

      {/* 2. chips */}
      <div className="chips" aria-hidden="true">
        <span className="chip chip-1"><i></i><i></i><i></i></span>
        <span className="chip chip-2"><i></i><i></i><i></i><i></i></span>
        <span className="chip chip-3"><i></i><i></i><i></i><i></i><i></i></span>
        <span className="chip chip-4"><i></i><i></i><i></i></span>
        <span className="chip chip-5"><i></i><i></i><i></i><i></i></span>
        <span className="chip chip-6"><i></i><i></i><i></i><i></i></span>
        <span className="chip chip-7"><i></i><i></i><i></i></span>
        <span className="chip chip-8"><i></i><i></i><i></i><i></i></span>
      </div>

      {/* 3. asterisk node */}
      <div className="asterisk-node" id="asteriskNode" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="asterisk">
          <g fill="#151110">
            <AsteriskPaths fill="#151110" />
          </g>
        </svg>
      </div>

      {/* 4. navigation */}
      <header className="nav">
        <div className="nav-bar">
          <a className="brand" href="#hero" aria-label="RIVO home">
            <span className="brand-tile">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <g fill="#f3ebe3">
                  <AsteriskPaths fill="#f3ebe3" />
                </g>
              </svg>
            </span>
            <span className="brand-word">RIVO</span>
          </a>

          <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
            <span className="menu-line"></span>
            <span className="menu-line"></span>
          </button>

          <nav className="menu" id="menu" aria-hidden="true">
            <a href="#hero"><span>Quick Order</span><span className="mono">01</span></a>
            <a href="#hero"><span>Services</span><span className="mono">02</span></a>
            <a href="#hero"><span>Partners</span><span className="mono">03</span></a>
            <a href="#faq"><span>FAQ</span><span className="mono">04</span></a>
          </nav>
        </div>

        <div className="nav-actions">
          <a className="btn btn-maroon" href="#faq">Get the app</a>
          <a className="btn btn-white" href="#faq">Partner with us</a>
        </div>
      </header>

      {/* 5. headline */}
      <div className="headline" id="headline">
        <p className="backed">
          Now live in <span className="f-tile">U</span> UAE
        </p>

        <h1 className="title">
          <span className="title-line">
            <span className="word"><span className="word-inner">Food,</span></span>
            <span className="word"><span className="word-inner taupe">groceries</span></span>
          </span>
          <span className="title-line">
            <span className="word"><span className="word-inner">&amp; parcels,</span></span>
            <span className="word"><span className="word-inner">one app.</span></span>
          </span>
        </h1>

        <p className="sub">Quick Order gets your meal in seconds. Fresh vegetables and groceries at your door. Parcels across the city — all in one app.</p>

        <div className="headline-actions">
          <a className="btn btn-maroon" href="#faq">Download the app</a>
          <a className="btn btn-white" href="#faq">Partner with us</a>
        </div>
      </div>

      {/* 6. the hand */}
      <div className="hand-wrap" id="handWrap">
        <canvas id="handCanvas" width={660} height={880} aria-hidden="true"></canvas>
      </div>
      <video id="handVideo" className="hand-video" src="assets/hand.mp4" muted playsInline preload="auto" aria-hidden="true"></video>

      {/* 7. info */}
      <div className="info" id="info">
        <p className="info-tag">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="tag-asterisk">
            <g fill="#77726a">
              <AsteriskPaths fill="#77726a" />
            </g>
          </svg>
          /Info/
        </p>
        <p className="info-body">
          RIVO is one simple platform for everything you need delivered — food from your favourite kitchens,
          <span> fresh vegetables and groceries from local stores, and parcels moved across the city, from a single bag to a full truck.</span>
        </p>
      </div>

      {/* 8. platform cards */}
      <div className="cards" id="cards">
        <article className="card" data-card>
          <div className="card-glare"></div>
          <header className="card-head">
            <div>
              <h3 className="card-title">Quick Orders</h3>
              <p className="card-date">This week · one-tap orders</p>
            </div>
            <div className="card-tools">
              <span className="icon-tile icon-cream" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4" fill="none" stroke="#3a1a1a" strokeWidth="1.6" /><path d="M12 7.6V12l3 1.8" fill="none" stroke="#3a1a1a" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </span>
              <span className="icon-tile icon-maroon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 19V11M10 19V6M15 19v-5M20 19V9" fill="none" stroke="#0b0b0b" strokeWidth="1.7" strokeLinecap="round" /></svg>
              </span>
              <span className="pill">Total
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="#0b0b0b" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </span>
            </div>
          </header>

          <p className="card-amount">12,480</p>
          <div className="card-badge-row">
            <span className="badge">
              18.5%
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16l6-6 4 4 6-7" fill="none" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
            <span className="badge-from">from last week</span>
          </div>

          <div className="card-foot">
            <svg className="donut" viewBox="0 0 34 34" aria-hidden="true">
              <circle cx="17" cy="17" r="13" fill="none" stroke="#4a2a28" strokeWidth="11" />
              <circle className="donut-arc" cx="17" cy="17" r="13" fill="none" stroke="#8d8784" strokeWidth="11"
                pathLength={100} strokeDasharray="100 100" strokeDashoffset={100} transform="rotate(-90 17 17)" />
            </svg>
            <ul className="legend">
              <li className="legend-head">All categories</li>
              <li><span className="dot"></span>Meals &amp; Drinks<b>7,490</b></li>
              <li><span className="dot"></span>Groceries &amp; Vegetables<b>3,495</b></li>
              <li><span className="dot"></span>Parcels &amp; Freight<b>1,495</b></li>
            </ul>
          </div>
        </article>

        <article className="card" data-card>
          <div className="card-glare"></div>
          <header className="card-head">
            <div>
              <h3 className="card-title">Partner Earnings</h3>
              <p className="card-date">This week · no hidden charges</p>
            </div>
            <div className="card-tools">
              <span className="icon-tile icon-cream" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4" fill="none" stroke="#3a1a1a" strokeWidth="1.6" /><path d="M12 7.6V12l3 1.8" fill="none" stroke="#3a1a1a" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </span>
              <span className="icon-tile icon-maroon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 19V11M10 19V6M15 19v-5M20 19V9" fill="none" stroke="#0b0b0b" strokeWidth="1.7" strokeLinecap="round" /></svg>
              </span>
              <span className="pill">Total
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="#0b0b0b" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </span>
            </div>
          </header>

          <p className="card-amount">AED 3,850</p>
          <div className="card-badge-row">
            <span className="badge">
              12.4%
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16l6-6 4 4 6-7" fill="none" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
            <span className="badge-from">from last week</span>
          </div>

          <div className="card-foot">
            <svg className="donut" viewBox="0 0 34 34" aria-hidden="true">
              <circle cx="17" cy="17" r="13" fill="none" stroke="#4a2a28" strokeWidth="11" />
              <circle className="donut-arc" cx="17" cy="17" r="13" fill="none" stroke="#8d8784" strokeWidth="11"
                pathLength={100} strokeDasharray="100 100" strokeDashoffset={100} transform="rotate(-90 17 17)" />
            </svg>
            <ul className="legend">
              <li className="legend-head">Breakdown</li>
              <li><span className="dot"></span>Trip payments<b>AED 3,210</b></li>
              <li><span className="dot"></span>Bonuses<b>AED 490</b></li>
              <li><span className="dot"></span>Tips<b>AED 150</b></li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <p className="about-pill">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="pill-asterisk">
          <g fill="#2e1816">
            <AsteriskPaths fill="#2e1816" />
          </g>
        </svg>
        ABOUT US
      </p>

      <h2 className="statement" id="statement">
        <span className="w">RIVO</span>
        <span className="tile-row" aria-hidden="true">
          <span className="tile tile-a">
            <svg viewBox="0 0 24 24"><g fill="#efe6d8"><AsteriskPaths fill="#efe6d8" /></g></svg>
          </span>
          <span className="tile tile-b">
            <svg viewBox="0 0 24 24"><g fill="#2e1816"><AsteriskPaths fill="#2e1816" /></g></svg>
          </span>
          <span className="tile tile-c">
            <svg viewBox="0 0 24 24"><g fill="#2e1816"><AsteriskPaths fill="#2e1816" /></g></svg>
          </span>
        </span>
        {[
          "brings", "food,", "fresh", "vegetables,", "groceries",
          "and", "parcel", "delivery", "into", "one",
          "simple", "app.", "Order", "in", "one", "tap,", "pay", "online,",
          "and", "watch", "every", "delivery", "move", "live", "on", "the", "map.",
        ].map((word) => (
          <span className="w" key={word}>{word}</span>
        ))}
      </h2>

      <dl className="stats" id="stats">
        <div className="stat">
          <dd className="stat-number" data-target="4" data-suffix=" apps">4 apps</dd>
          <dt className="stat-label">Customer, Partner, Admin, Website</dt>
        </div>
        <div className="stat">
          <dd className="stat-number" data-target="0" data-suffix=" charges">0 charges</dd>
          <dt className="stat-label">Hidden charges for delivery partners</dt>
        </div>
        <div className="stat">
          <dd className="stat-number" data-target="1" data-suffix=" tap">1 tap</dd>
          <dt className="stat-label">Quick Order — order in seconds</dt>
        </div>
      </dl>

      <div className="bronze" id="bronze">
        <span className="bronze-streak" id="bronzeStreak"></span>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "What can I order on RIVO?",
    a: "Food from your favourite kitchens, fresh vegetables and groceries from local stores, and parcels moved across the city — from a single bag to a full truck. All from one app, one account.",
    open: true,
  },
  {
    q: "What is Quick Order?",
    a: "The fastest way to buy food. A curated showcase of dishes opens the moment you open the app — pick one, confirm, done. No long menus, no checkout pages. Restaurant and store owners can list their new dishes there too.",
  },
  {
    q: "How much do delivery partners earn?",
    a: "Genuine money, no games. Every trip shows exactly what it pays before you accept it, with zero hidden deductions. Payouts arrive fast, and your full earning history stays in the partner app.",
  },
  {
    q: "How do I pay for my orders?",
    a: "Pay online with UPI, cards or wallets, or choose cash on delivery. What you see at checkout is exactly what you pay — transparent pricing, records and invoices all inside the app.",
  },
  {
    q: "Can my restaurant or store join RIVO?",
    a: "Yes. Kitchens, grocery stores and delivery partners can apply in minutes from the partner app. Applications reach our team the same day, and you can track the approval status inside the app.",
  },
];

function Closing() {
  useEffect(() => {
    const cleanup = initFaq();
    return cleanup;
  }, []);

  return (
    <section className="closing" id="faq">
      <canvas className="dots-bg" id="faqDots" aria-hidden="true"></canvas>
      <div className="content">
        <h2>Questions, answered</h2>
        <div className="faq" id="faqCard">
          {FAQS.map((item, index) => (
            <div className="q" data-open={item.open ? "" : undefined} key={index}>
              <button aria-expanded={item.open ? "true" : "false"}>
                {item.q}
                <svg viewBox="0 0 14 14"><path d="M3 5l4 4 4-4" /></svg>
              </button>
              <div className="a"><div><p>{item.a}</p></div></div>
            </div>
          ))}
        </div>
        <footer>
          <div>
            <a className="brand" href="#faq" aria-label="RIVO">
              <span className="mark">
                <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="6" cy="6" r="3" /><circle cx="14" cy="6" r="3" /><circle cx="6" cy="14" r="3" /><circle cx="14" cy="14" r="3" /></svg>
              </span>
              RIVO
            </a>
            <p className="tag">One simple app for everything you need delivered — food, fresh vegetables, groceries and parcels. Order in one tap, pay online, and track every delivery live.</p>
            <nav className="social" aria-label="Social">
              <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6" /></svg></a>
              <a href="#" aria-label="X"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" /></svg></a>
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.01" /></svg></a>
              <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5Z" /></svg></a>
            </nav>
            <p className="copy">© RIVO 2026 · All rights reserved</p>
          </div>
          <div className="links">
            <div><h3>Product</h3><ul><li><a href="#faq">Quick Order</a></li><li><a href="#faq">Food Delivery</a></li><li><a href="#faq">Groceries &amp; Vegetables</a></li><li><a href="#faq">Parcel &amp; Freight</a></li><li><a href="#faq">RIVO Partner</a></li><li><a href="#faq">RIVO AI · coming soon</a></li></ul></div>
            <div><h3>Company</h3><ul><li><a href="#faq">About</a></li><li><a href="#faq">Partner with us</a></li><li><a href="#faq">Careers</a></li><li><a href="#faq">Contact</a></li><li><a href="#faq">Privacy</a></li><li><a href="#faq">Terms</a></li></ul></div>
            <div><h3>Support</h3><ul><li><a href="#faq">Help Center</a></li><li><a href="#faq">Partner Support</a></li><li><a href="#faq">Track an Order</a></li><li><a href="#faq">Status</a></li><li><a href="#faq">FAQs</a></li></ul></div>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const cleanup = initEffects();
    return cleanup;
  }, []);

  return (
    <main className="page">
      <Hero />
      <About />
      <Closing />
    </main>
  );
}
