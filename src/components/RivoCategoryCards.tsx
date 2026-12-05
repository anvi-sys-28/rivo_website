import { useEffect, useState, type ReactNode } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Package,
  ShoppingBasket,
  ShoppingCart,
  Utensils,
} from 'lucide-react'

interface HeroCategoryCard {
  id: string
  lines: string[]
  image: string
  backdrop: string
  icon: ReactNode
}

const HERO_CARDS: HeroCategoryCard[] = [
  {
    id: 'fresh-vegetables',
    lines: ['Fresh', 'Vegetables'],
    image: '/fresh/Gemini_Generated_Image_9teua29teua29teu.webp',
    backdrop:
      'radial-gradient(circle at 55% 32%, #4a7c2c 0%, #1d3a10 58%, #0b1606 100%)',
    icon: <ShoppingBasket className='rivo-hc-icon' strokeWidth={1.8} aria-hidden='true' />,
  },
  {
    id: 'food-delivery',
    lines: ['Food', 'Delivery'],
    image: '/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).webp',
    backdrop:
      'radial-gradient(circle at 55% 35%, #7c491e 0%, #3a1f0b 58%, #140a03 100%)',
    icon: <Utensils className='rivo-hc-icon' strokeWidth={1.8} aria-hidden='true' />,
  },
  {
    id: 'groceries',
    lines: ['Groceries'],
    image: '/fresh/Gemini_Generated_Image_9teua29teua29teu (3).webp',
    backdrop:
      'radial-gradient(circle at 55% 35%, #8b6a3e 0%, #3e2e19 58%, #141009 100%)',
    icon: <ShoppingCart className='rivo-hc-icon' strokeWidth={1.8} aria-hidden='true' />,
  },
  {
    id: 'cargo-parcels',
    lines: ['Cargo', '& Parcels'],
    image: '/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.webp',
    backdrop:
      'radial-gradient(circle at 55% 32%, #7a818b 0%, #3d4249 58%, #14171a 100%)',
    icon: <Package className='rivo-hc-icon' strokeWidth={1.8} aria-hidden='true' />,
  },
]

export default function RivoCategoryCards() {
  const [activeIndex, setActiveIndex] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [paused])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev + HERO_CARDS.length - 1) % HERO_CARDS.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length)
  }

  return (
    <div
      className='rivo-hc-wrap'
      aria-label='RIVO services'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className='rivo-hc-stage'>
        <button
          type='button'
          className='rivo-hc-nav rivo-hc-nav-prev'
          onClick={handlePrev}
          aria-label='Previous service'
        >
          <ChevronLeft aria-hidden='true' />
        </button>

        <div className='rivo-hc-tray'>
          <div className='rivo-hc-grid'>
            {HERO_CARDS.map((card, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={card.id}
                  type='button'
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`rivo-hc-card${isActive ? ' is-active' : ''}`}
                  style={{ background: card.backdrop }}
                >
                  <span className='rivo-hc-art' aria-hidden='true'>
                    <img
                      src={encodeURI(card.image)}
                      alt=''
                      className='rivo-hc-img'
                    />
                  </span>
                  <span className='rivo-hc-scrim' aria-hidden='true' />
                  <span className='rivo-hc-content'>
                    {card.icon}
                    <span className='rivo-hc-title'>
                      {card.lines.map((line) => (
                        <span key={line} className='block'>
                          {line}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <button
          type='button'
          className='rivo-hc-nav rivo-hc-nav-next'
          onClick={handleNext}
          aria-label='Next service'
        >
          <ChevronRight aria-hidden='true' />
        </button>
      </div>

      <div className='rivo-hc-dots' role='tablist' aria-label='Select service'>
        {HERO_CARDS.map((card, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={card.id}
              type='button'
              role='tab'
              aria-selected={isActive}
              aria-label={card.lines.join(' ')}
              onClick={() => setActiveIndex(idx)}
              className={`rivo-hc-dot${isActive ? ' is-active' : ''}`}
            />
          )
        })}
      </div>
    </div>
  )
}
