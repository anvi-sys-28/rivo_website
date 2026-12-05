import Elias, { type EliasProps } from '@/components/ui/elias-author-hero'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import RivoLaunchingCountries from '@/components/RivoLaunchingCountries'
import RivoCategoryCards from '@/components/RivoCategoryCards'
import { useLanguage } from '@/lib/i18n'
import { useAppModal } from '@/components/RivoAppModal'

const BASE_HERO_CONFIG: Pick<EliasProps, 'brand' | 'name' | 'socialLinks'> = {
  brand: {
    name: 'RIVO',
    href: '#top',
    logoSrc: '/al.webp',
    fallbackLogoSrc: '/CC.webp',
  },
  name: {
    first: 'RIVO',
    last: 'ORDERS',
  },
  socialLinks: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X', href: 'https://x.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
}

const NO_PORTRAIT_CSS = `
.rivo-no-portrait .ea-hero {
  --color-ea-page: #B7FF00;
  --color-ea-accent: #B7FF00;
  --color-ea-ink: #0f1410;
  --color-ea-muted: #1b2809;
  --color-ea-paper: #ffffff;
  background-color: #B7FF00;
}

.rivo-no-portrait .ea-figure::after {
  display: none;
}

.rivo-no-portrait .ea-name-first {
  color: #ffffff;
}

.rivo-no-portrait .rivo-o-mask {
  clip-path: inset(var(--ea-mask-top) -0.55em var(--ea-mask-bottom) -0.25em);
}

.rivo-no-portrait .rivo-o-face {
  position: absolute;
  top: 13.6%;
  bottom: 13.6%;
  left: 3.5%;
  right: 3.5%;
  pointer-events: none;
  z-index: 3;
}

.rivo-no-portrait .rivo-o-inner-tint {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 58%;
  height: 64%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.72);
  z-index: 1;
}

.rivo-no-portrait .rivo-o-eyebrow {
  position: absolute;
  left: 50%;
  top: 6%;
  width: 74%;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 2;
  display: block;
}

.rivo-no-portrait .rivo-o-glass {
  position: absolute;
  left: 50%;
  top: 22%;
  width: 112%;
  max-width: none;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 4;
  display: block;
}

.rivo-no-portrait .rivo-o-smile {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 58%;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 3;
  display: block;
}

.rivo-no-portrait .rivo-o-rays {
  position: absolute;
  left: 100%;
  top: 9%;
  width: 36%;
  max-width: none;
  height: auto;
  transform: rotate(6deg);
  z-index: 4;
  display: block;
}

.rivo-no-portrait .ea-name-last {
  color: #000000;
}

.rivo-no-portrait .ea-ink-first {
  color: #0f1410;
}

.rivo-no-portrait .ea-ink-last {
  color: #ffffff;
}

.rivo-no-portrait .ea-intro-rule {
  background-color: #0f1410;
}

.rivo-no-portrait .ea-intro-roles .text-ea-accent,
.rivo-no-portrait .ea-book-topics .text-ea-accent {
  color: #0f1410;
  background-color: transparent;
}

.rivo-no-portrait .ea-nav-status-dot {
  background-color: #0f1410;
}

.rivo-no-portrait .ea-nav-link[aria-current='page'] {
  color: #0f1410;
  font-weight: 700;
}

.rivo-no-portrait .ea-cta-mark {
  background: #ffffff;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-sheet .ea-cta-mark,
.rivo-no-portrait .ea-letter-stamp.is-pressed {
  background: #B7FF00;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-stamp {
  border-color: #0f1410;
  color: #0f1410;
}

.rivo-no-portrait .ea-postmark {
  border-color: #0f1410;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-caret {
  background: #0f1410;
}

.rivo-no-portrait .ea-letter-photos {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 6px;
}

.rivo-no-portrait .ea-letter-photo-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(38px, 3.6vw, 48px);
  height: clamp(38px, 3.6vw, 48px);
  padding: 3px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid rgba(23, 20, 18, 0.14);
  box-shadow: 0 3px 10px -2px rgba(23, 20, 18, 0.16);
}

.rivo-no-portrait .ea-letter-photo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.rivo-no-portrait .ea-book-frame {
  background: #f3ede2;
  border: 1px solid rgba(15, 20, 16, 0.12);
  box-shadow: 0 20px 44px -18px rgba(10, 26, 12, 0.28);
}

.rivo-no-portrait .ea-book-label {
  color: #0f1410;
  font-weight: 700;
}

.rivo-no-portrait .rivo-launching {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: fit-content;
}

.rivo-no-portrait .rivo-launching-label {
  margin: 0;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #0f1410;
}

.rivo-no-portrait .rivo-launching-viewport {
  position: relative;
  overflow: hidden;
  width: 90px;
  mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
}

.rivo-no-portrait .rivo-launching-track {
  display: flex;
  width: max-content;
  animation: rivoFlagsMarquee 8s linear infinite;
}

.rivo-no-portrait .rivo-launching-viewport:hover .rivo-launching-track {
  animation-play-state: paused;
}

.rivo-no-portrait .rivo-launching-group {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-right: 14px;
}

.rivo-no-portrait .rivo-flag-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rivo-no-portrait .rivo-flag-svg {
  width: 34px;
  height: 23px;
  border-radius: 3px;
  display: block;
  box-shadow: 0 2px 5px rgba(15, 20, 16, 0.28);
}

@keyframes rivoFlagsMarquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rivo-no-portrait .rivo-launching-track {
    animation: none;
  }
}

/* ---- Slanted 4-card hero carousel (replaces letter/envelope) ---- */
.rivo-no-portrait .rivo-hc-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 18px 8px;
}

.rivo-no-portrait .rivo-hc-stage {
  position: relative;
  width: 100%;
}

.rivo-no-portrait .rivo-hc-tray {
  width: 100%;
  padding: 10px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.26);
  border: 1.5px solid rgba(255, 255, 255, 0.34);
  box-shadow: 0 22px 44px -18px rgba(24, 48, 0, 0.28);
  transform: skewX(-7deg);
}

.rivo-no-portrait .rivo-hc-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.rivo-no-portrait .rivo-hc-card {
  position: relative;
  aspect-ratio: 1 / 1.08;
  border-radius: 16px;
  overflow: hidden;
  border: 2.5px solid transparent;
  padding: 0;
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    box-shadow 0.35s ease;
}

.rivo-no-portrait .rivo-hc-card.is-active {
  transform: scale(1.07) translateY(-2px);
  z-index: 4;
  border-color: #ffffff;
  box-shadow: 0 18px 34px -10px rgba(0, 0, 0, 0.48);
}

.rivo-no-portrait .rivo-hc-art {
  position: absolute;
  inset: -6% -8% 12% -8%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  transform: skewX(7deg);
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-img {
  max-width: 92%;
  max-height: 92%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.38));
}

.rivo-no-portrait .rivo-hc-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(8, 12, 6, 0.02) 0%,
    rgba(8, 12, 6, 0.22) 45%,
    rgba(8, 12, 6, 0.92) 100%
  );
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-content {
  position: absolute;
  left: 14px;
  right: 10px;
  bottom: 12px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  color: #ffffff;
  transform: skewX(7deg);
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-icon {
  width: 22px;
  height: 22px;
  color: #ffffff;
  flex-shrink: 0;
}

.rivo-no-portrait .rivo-hc-title {
  font-size: clamp(12.5px, 1.25vw, 16px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: #ffffff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.rivo-no-portrait .rivo-hc-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 34px;
  height: 34px;
  border-radius: 9999px;
  border: 0;
  background: #f8faed;
  color: #0f1410;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.rivo-no-portrait .rivo-hc-nav:hover {
  background: #ffffff;
  transform: translateY(-50%) scale(1.06);
}

.rivo-no-portrait .rivo-hc-nav-prev {
  left: -17px;
}

.rivo-no-portrait .rivo-hc-nav-next {
  right: -17px;
}

.rivo-no-portrait .rivo-hc-nav svg {
  width: 17px;
  height: 17px;
}

.rivo-no-portrait .rivo-hc-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}

.rivo-no-portrait .rivo-hc-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.rivo-no-portrait .rivo-hc-dot.is-active {
  background: #ffffff;
  transform: scale(1.15);
}

@media (max-width: 759px) {
  .rivo-no-portrait .rivo-hc-wrap {
    padding: 4px 12px 8px;
  }

  .rivo-no-portrait .rivo-hc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .rivo-no-portrait .rivo-hc-tray {
    transform: skewX(-3deg);
  }

  .rivo-no-portrait .rivo-hc-art,
  .rivo-no-portrait .rivo-hc-content {
    transform: skewX(3deg);
  }
}

@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .rivo-no-portrait .ea-socials {
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(284 * var(--ea-u), 260px), 100% - 92 * var(--ea-u) - 44px);
    width: min(100%, calc(400 * var(--ea-u)));
  }

  .rivo-no-portrait .ea-pad {
    left: calc(350 * var(--ea-u));
    width: calc(100% - 350 * var(--ea-u));
    height: auto;
    top: calc(var(--ea-last-base) + 18 * var(--ea-u));
    display: flex;
    align-items: center;
  }

  .rivo-no-portrait .ea-pad-inner {
    width: 100%;
    min-height: 0;
    padding: calc(8 * var(--ea-u)) calc(12 * var(--ea-u)) calc(12 * var(--ea-u)) calc(16 * var(--ea-u));
  }
}
`

export default function RivoHero() {
  const { t } = useLanguage()
  const { openAppModal } = useAppModal()

  return (
    <>
      <style>{NO_PORTRAIT_CSS}</style>
      <Elias
        {...BASE_HERO_CONFIG}
        decorateO={true}
        navStatus={t.hero.navStatus}
        navLinks={t.hero.navLinks}
        navCta={{
          ...t.hero.navCta,
          onClick: (e) => {
            e.preventDefault()
            openAppModal()
          },
        }}
        navExtra={<LanguageSwitcher />}
        intro={t.hero.intro}
        books={t.hero.books}
        bookCard={t.hero.bookCard}
        letter={t.hero.letter}
        padContent={<RivoCategoryCards />}
        socialContent={<RivoLaunchingCountries />}
        className='rivo-no-portrait'
      />
    </>
  )
}
