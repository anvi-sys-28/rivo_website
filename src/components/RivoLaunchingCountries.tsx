import type { ReactNode } from 'react'

interface CountryItem {
  name: string
  code: string
  flag: ReactNode
}

function OmanFlag() {
  return (
    <svg viewBox='0 0 28 20' className='rivo-flag-svg' aria-hidden='true'>
      <rect width='28' height='20' fill='#ffffff' />
      <rect y='6.67' width='28' height='6.67' fill='#db161b' />
      <rect y='13.33' width='28' height='6.67' fill='#008000' />
      <rect width='8' height='20' fill='#db161b' />
      <circle cx='4' cy='5.2' r='1.7' fill='none' stroke='#ffffff' strokeWidth='0.8' />
    </svg>
  )
}

function UaeFlag() {
  return (
    <svg viewBox='0 0 28 20' className='rivo-flag-svg' aria-hidden='true'>
      <rect width='28' height='6.67' fill='#00732f' />
      <rect y='6.67' width='28' height='6.67' fill='#ffffff' />
      <rect y='13.33' width='28' height='6.67' fill='#000000' />
      <rect width='7.5' height='20' fill='#ff0000' />
    </svg>
  )
}

function SingaporeFlag() {
  return (
    <svg viewBox='0 0 28 20' className='rivo-flag-svg' aria-hidden='true'>
      <rect width='28' height='10' fill='#ef3340' />
      <rect y='10' width='28' height='10' fill='#ffffff' />
      <circle cx='5.4' cy='5' r='3.1' fill='#ffffff' />
      <circle cx='6.5' cy='5' r='2.55' fill='#ef3340' />
      <circle cx='8.4' cy='3.3' r='0.6' fill='#ffffff' />
      <circle cx='9.8' cy='4.6' r='0.6' fill='#ffffff' />
      <circle cx='9.2' cy='6.3' r='0.6' fill='#ffffff' />
      <circle cx='7.4' cy='6.3' r='0.6' fill='#ffffff' />
      <circle cx='6.9' cy='4.6' r='0.6' fill='#ffffff' />
    </svg>
  )
}

function UkFlag() {
  return (
    <svg viewBox='0 0 28 20' className='rivo-flag-svg' aria-hidden='true'>
      <rect width='28' height='20' fill='#012169' />
      <path d='M0 0L28 20M28 0L0 20' stroke='#ffffff' strokeWidth='3.6' />
      <path d='M0 0L28 20M28 0L0 20' stroke='#c8102e' strokeWidth='1.6' />
      <path d='M14 0V20M0 10H28' stroke='#ffffff' strokeWidth='5.4' />
      <path d='M14 0V20M0 10H28' stroke='#c8102e' strokeWidth='3.2' />
    </svg>
  )
}

const LAUNCH_COUNTRIES: CountryItem[] = [
  { name: 'Oman', code: 'OM', flag: <OmanFlag /> },
  { name: 'UAE', code: 'AE', flag: <UaeFlag /> },
  { name: 'Singapore', code: 'SG', flag: <SingaporeFlag /> },
  { name: 'UK', code: 'GB', flag: <UkFlag /> },
]

function CountryFlag({ item }: { item: CountryItem }) {
  return (
    <span className='rivo-flag-item' title={item.name} aria-label={item.name}>
      {item.flag}
    </span>
  )
}

export default function RivoLaunchingCountries() {
  return (
    <div className='rivo-launching' aria-label='Launching in Oman, UAE, Singapore, UK'>
      <p className='rivo-launching-label'>Launching in</p>
      <div className='rivo-launching-viewport'>
        <div className='rivo-launching-track'>
          <div className='rivo-launching-group'>
            {LAUNCH_COUNTRIES.map((country) => (
              <CountryFlag key={`a-${country.code}`} item={country} />
            ))}
          </div>
          <div className='rivo-launching-group' aria-hidden='true'>
            {LAUNCH_COUNTRIES.map((country) => (
              <CountryFlag key={`b-${country.code}`} item={country} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
