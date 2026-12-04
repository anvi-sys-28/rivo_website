import { useEffect, useRef, useState } from 'react'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { LANGUAGES, useLanguage, type LanguageCode } from '@/lib/i18n'

function CountryFlag({ code }: { code: LanguageCode }) {
  switch (code) {
    case 'en':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='20' height='14' fill='#012169' />
          <path d='M0 0L20 14M20 0L0 14' stroke='#ffffff' strokeWidth='2.4' />
          <path d='M0 0L20 14M20 0L0 14' stroke='#C8102E' strokeWidth='1.2' />
          <path d='M10 0V14M0 7H20' stroke='#ffffff' strokeWidth='4' />
          <path d='M10 0V14M0 7H20' stroke='#C8102E' strokeWidth='2.4' />
        </svg>
      )
    case 'ar':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='20' height='4.67' y='0' fill='#00732F' />
          <rect width='20' height='4.67' y='4.67' fill='#ffffff' />
          <rect width='20' height='4.66' y='9.34' fill='#000000' />
          <rect width='5.5' height='14' x='0' y='0' fill='#FF0000' />
        </svg>
      )
    case 'zh':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='20' height='7' y='0' fill='#EF3340' />
          <rect width='20' height='7' y='7' fill='#ffffff' />
          <circle cx='5.4' cy='3.5' r='2.3' fill='#ffffff' />
          <circle cx='6.3' cy='3.5' r='1.9' fill='#EF3340' />
          <circle cx='7.5' cy='2.6' r='0.35' fill='#ffffff' />
          <circle cx='8.4' cy='3.4' r='0.35' fill='#ffffff' />
          <circle cx='7.5' cy='4.4' r='0.35' fill='#ffffff' />
          <circle cx='6.6' cy='3.6' r='0.35' fill='#ffffff' />
        </svg>
      )
    case 'es':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='20' height='3.5' y='0' fill='#AA151B' />
          <rect width='20' height='7' y='3.5' fill='#F1BF00' />
          <rect width='20' height='3.5' y='10.5' fill='#AA151B' />
          <rect x='4.2' y='5.2' width='2.2' height='3.6' rx='0.6' fill='#AA151B' />
        </svg>
      )
    case 'fr':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='6.67' height='14' x='0' fill='#0055A4' />
          <rect width='6.67' height='14' x='6.67' fill='#ffffff' />
          <rect width='6.66' height='14' x='13.34' fill='#EF4135' />
        </svg>
      )
    case 'it':
      return (
        <svg viewBox='0 0 20 14' className='h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10' aria-hidden>
          <rect width='6.67' height='14' x='0' fill='#009246' />
          <rect width='6.67' height='14' x='6.67' fill='#ffffff' />
          <rect width='6.66' height='14' x='13.34' fill='#CE2B37' />
        </svg>
      )
  }
}

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className='relative z-[70]'>
      <button
        type='button'
        aria-haspopup='menu'
        aria-expanded={open}
        aria-label={`Language: ${current.nativeName}`}
        onClick={() => setOpen((prev) => !prev)}
        className='inline-flex h-[44px] items-center gap-2 rounded-full border border-[#171412]/20 bg-white/95 px-3 text-[12px] font-semibold tracking-[0.06em] text-[#171412] shadow-xs backdrop-blur-xs transition-colors hover:border-[#171412]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ce03b]'
      >
        <CountryFlag code={current.code} />
        <ChevronDownIcon
          className={`h-3.5 w-3.5 text-[#171412]/70 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          strokeWidth={2.2}
          aria-hidden
        />
      </button>

      {open && (
        <div
          role='menu'
          aria-label='Select language'
          className='absolute top-[calc(100%+10px)] right-0 min-w-[184px] rounded-xl border border-[#171412]/10 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(23,20,18,0.22)]'
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang
            return (
              <button
                key={item.code}
                type='button'
                role='menuitemradio'
                aria-checked={active}
                onClick={() => {
                  setLang(item.code)
                  setOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[12px] font-semibold tracking-[0.06em] transition-colors ${
                  active
                    ? 'bg-[#f6f4f0] text-[#171412]'
                    : 'text-[#171412]/80 hover:bg-[#f6f4f0]/70 hover:text-[#171412]'
                }`}
              >
                <CountryFlag code={item.code} />
                <span className='flex-1'>{item.label}</span>
                {active && <CheckIcon className='h-4 w-4 text-[#16b831]' strokeWidth={2.6} aria-hidden />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
