import { useEffect, useState } from 'react'
import { useAppModal } from '@/components/RivoAppModal'
import { useLanguage } from '@/lib/i18n'

export default function RivoStickyNav() {
  const [visible, setVisible] = useState(false)
  const { openAppModal } = useAppModal()
  const { t } = useLanguage()

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling 80% of viewport height (past the hero)
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      aria-label="Site navigation"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        background: 'rgba(11, 11, 11, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '0 2rem',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
      }}
    >
      {/* Logo */}
      <a
        href="#top"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        <img
          src="/a.webp"
          alt="RIVO"
          style={{ height: '28px', width: 'auto', objectFit: 'contain' }}
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement
            img.style.display = 'none'
            const fallback = img.nextElementSibling as HTMLElement | null
            if (fallback) fallback.style.display = 'block'
          }}
        />
        <span
          style={{
            display: 'none',
            fontWeight: 800,
            fontSize: '1.2rem',
            letterSpacing: '-0.02em',
            color: '#c8ff00',
          }}
        >
          RIVO
        </span>
      </a>

      {/* Nav links */}
      <ul
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        {[
          { label: t.hero.navLinks.left[0].label, href: '#top' },
          { label: t.hero.navLinks.left[1]?.label ?? 'Services', href: '#about' },
          { label: t.hero.navLinks.right[0]?.label ?? 'Partners', href: '#about' },
          { label: t.hero.navLinks.right[1]?.label ?? 'FAQ', href: '#faq' },
        ].map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              style={{
                color: 'rgba(246,244,240,0.75)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                padding: '0.3rem 0.75rem',
                borderRadius: '6px',
                transition: 'color 0.2s ease, background 0.2s ease',
                display: 'block',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#f6f4f0'
                ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.08)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = 'rgba(246,244,240,0.75)'
                ;(e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        type="button"
        onClick={openAppModal}
        style={{
          flexShrink: 0,
          background: '#c8ff00',
          color: '#0b0b0b',
          border: 'none',
          borderRadius: '999px',
          padding: '0.45rem 1.1rem',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'background 0.2s ease, transform 0.2s ease',
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLButtonElement).style.background = '#d4ff26'
          ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.03)'
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLButtonElement).style.background = '#c8ff00'
          ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'
        }}
      >
        {t.hero.navCta.label}
      </button>
    </nav>
  )
}
