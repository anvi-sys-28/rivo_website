import { WordmarkRevealFooter, type FooterOffice, type FooterSocial } from '@/components/ui/wordmark-reveal-footer'
import { useLanguage } from '@/lib/i18n'

const RIVO_OFFICES: FooterOffice[] = [
  { city: 'Dubai', timeZone: 'Asia/Dubai' },
  { city: 'Muscat', timeZone: 'Asia/Muscat' },
  { city: 'London', timeZone: 'Europe/London' },
  { city: 'Singapore', timeZone: 'Asia/Singapore' },
]

const INSTAGRAM_URL =
  'https://www.instagram.com/_rivo_official1?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=='

const RIVO_SOCIALS: FooterSocial[] = [
  {
    label: 'RIVO on Instagram',
    href: INSTAGRAM_URL,
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
        <rect x='3' y='3' width='18' height='18' rx='5' />
        <circle cx='12' cy='12' r='4' />
        <path d='M17 7v.01' />
      </svg>
    ),
  },
  {
    label: 'RIVO on LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
        <rect x='3' y='3' width='18' height='18' rx='3' />
        <path d='M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6' />
      </svg>
    ),
  },
  {
    label: 'RIVO on X',
    href: 'https://x.com',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' aria-hidden='true'>
        <path d='M4 4l16 16M20 4L4 20' />
      </svg>
    ),
  },
  {
    label: 'RIVO on YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
        <rect x='3' y='5' width='18' height='14' rx='4' />
        <path d='M10 9.5v5l4.5-2.5Z' />
      </svg>
    ),
  },
]

export default function RivoFooter() {
  const { t } = useLanguage()

  return (
    <WordmarkRevealFooter
      id='footer'
      wordmark='RIVO'
      brand={{
        name: 'RIVO',
        logoSrc: '/a.png',
        logoFallbackSrc: '/al.png',
        blurb: t.closing.tagline,
      }}
      columns={t.footer.columns}
      status={{ label: t.footer.status, tone: 'ok' }}
      offices={RIVO_OFFICES}
      newsletter={{
        placeholder: t.footer.newsletterPlaceholder,
        buttonLabel: t.footer.newsletterButton,
        doneLabel: t.footer.newsletterDone,
        onSubscribe: () => new Promise((resolve) => window.setTimeout(resolve, 450)),
      }}
      socials={RIVO_SOCIALS}
      legal={[]}
      reveal='inView'
      className='rivo-footer-surface border-t border-border'
    />
  )
}
