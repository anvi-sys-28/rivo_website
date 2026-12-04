import '../styles/features.css';

const FEATURES = [
  {
    id: 'food',
    title: 'Food Delivery',
    icon: '🍽️',
    color: '#ff6b35',
    items: [
      'Restaurant food ordering',
      'Cloud kitchen ordering',
      'Multi-cuisine food discovery',
      'Online food payments',
      'Doorstep food delivery',
      'Live order tracking'
    ]
  },
  {
    id: 'grocery',
    title: 'Grocery & Fresh Produce',
    icon: '🥬',
    color: '#4caf50',
    items: [
      'Daily grocery shopping',
      'Fresh vegetables and fruits',
      'Dairy products and essentials',
      'Retail grocery orders',
      'Wholesale grocery orders',
      'Factory and bulk purchasing'
    ]
  },
  {
    id: 'daily',
    title: 'RIVO Daily - Subscriptions',
    icon: '📅',
    color: '#c8ff00',
    items: [
      'Daily milk delivery',
      'Bread and egg subscriptions',
      'Fruits and vegetables subscriptions',
      'Recurring doorstep deliveries',
      'Scheduled morning deliveries',
      'Custom recurring delivery plans'
    ]
  },
  {
    id: 'parcel',
    title: 'Parcel & Courier',
    icon: '📦',
    color: '#2196f3',
    items: [
      'On-demand parcel delivery',
      'Bike-based deliveries',
      'Scheduled parcel pickups',
      'Multi-stop delivery bookings',
      'Live parcel tracking'
    ]
  },
  {
    id: 'cargo',
    title: 'Cargo & Transportation',
    icon: '🚚',
    color: '#9c27b0',
    items: [
      'Three-wheeler transportation',
      'Mini-truck booking',
      'Truck booking',
      'Refrigerated vehicle booking',
      'Multi-stop cargo transportation',
      'Scheduled transportation',
      'Custom freight quotations'
    ]
  },
  {
    id: 'b2b',
    title: 'Business & Commercial Logistics',
    icon: '🏢',
    color: '#ff9800',
    items: [
      'Business-to-business deliveries',
      'Wholesale transportation',
      'Factory logistics',
      'Commercial cargo movement',
      'Bulk goods transportation',
      'Retailer and supplier deliveries'
    ]
  }
];

const SMART_FEATURES = [
  {
    name: 'RIVO Crave',
    desc: 'Swipe-based food discovery',
    icon: '❤️'
  },
  {
    name: 'RIVO AI',
    desc: 'Personal food assistant',
    icon: '🤖'
  },
  {
    name: 'RIVO Together',
    desc: 'Group ordering with shared cart',
    icon: '👥'
  },
  {
    name: 'RIVO Budget Mode',
    desc: 'Smart budget management',
    icon: '💰'
  },
  {
    name: 'RIVO Schedule My Life',
    desc: 'Automated recurring orders',
    icon: '⏰'
  },
  {
    name: 'RIVO Smart Notifications',
    desc: 'Personalised notifications',
    icon: '🔔'
  }
];

function FeatureCard({ feature, index }) {
  return (
    <div 
      className="feature-card"
      style={{ 
        '--accent': feature.color,
        '--delay': `${index * 0.1}s`
      }}
    >
      <div className="feature-card-header">
        <span className="feature-icon" aria-label={feature.title}>{feature.icon}</span>
        <h3 className="feature-title">{feature.title}</h3>
      </div>
      <ul className="feature-list">
        {feature.items.map((item, i) => (
          <li key={i} className="feature-item">
            <span className="feature-check">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SmartFeatureChip({ feature, index }) {
  return (
    <div 
      className="smart-chip"
      style={{ '--delay': `${index * 0.08}s` }}
    >
      <span className="smart-icon">{feature.icon}</span>
      <div className="smart-content">
        <strong className="smart-name">{feature.name}</strong>
        <span className="smart-desc">{feature.desc}</span>
      </div>
    </div>
  );
}

export default function RivoFeatures() {
  return (
    <section className="features" id="features">
      <div className="features-container">
        <header className="features-header">
          <h2 className="features-title">
            Everything You Need,<br />
            One Platform
          </h2>
          <p className="features-subtitle">
            Food, groceries, logistics and more — delivered across Dubai, Oman, UK and Singapore
          </p>
        </header>

        <div className="features-grid">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        <div className="smart-features">
          <h3 className="smart-title">Smart Experiences</h3>
          <div className="smart-grid">
            {SMART_FEATURES.map((feature, index) => (
              <SmartFeatureChip key={feature.name} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
