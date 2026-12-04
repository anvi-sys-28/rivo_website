import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/lib/i18n'

interface MetricItem {
  target: number
  decimals: number
  prefix?: string
  suffix: string
}

const METRIC_NUMBERS: MetricItem[] = [
  { target: 2.5, decimals: 1, suffix: 'k+' },
  { target: 50, decimals: 0, suffix: 'k+' },
  { target: 4.9, decimals: 1, suffix: '/5.0' },
  { target: 300, decimals: 0, suffix: '+' },
  { target: 4, decimals: 0, suffix: '' },
]

function formatValue(value: number, decimals: number) {
  return decimals > 0 ? value.toFixed(decimals) : String(Math.round(value))
}

export default function RivoMetrics() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setProgress(1)
      return
    }

    let rafId = 0
    let started = false

    const startAnimation = () => {
      if (started) return
      started = true
      const duration = 1200
      const begin = performance.now()

      const tick = (now: number) => {
        const t = Math.min(1, (now - begin) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setProgress(eased)
        if (t < 1) rafId = requestAnimationFrame(tick)
      }

      rafId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id='metrics'
      aria-label='RIVO by the stats'
      className='w-full bg-[#0e1209] px-6 py-20 text-[#f5f7f0] sm:px-10 md:py-28'
    >
      <div className='mx-auto flex max-w-[1160px] flex-col items-center'>
        <h2 className='text-center text-[clamp(30px,4.2vw,52px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#f5f7f0]'>
          {t.metrics.headingPrefix} <span className='text-[#c8ff00]'>{t.metrics.headingAccent}</span>
        </h2>

        <dl className='mt-14 grid w-full grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8'>
          {METRIC_NUMBERS.map((item, idx) => {
            const current = formatValue(item.target * progress, item.decimals)
            const label = t.metrics.labels[idx]
            return (
              <div key={idx} className='flex flex-col items-center text-center'>
                <dd className='m-0 flex items-baseline justify-center font-bold italic tracking-[-0.03em] text-[#f6f8f2] tabular-nums text-[clamp(34px,3.6vw,48px)] leading-none'>
                  {item.prefix ? <span>{item.prefix}</span> : null}
                  <span>{current}</span>
                  {item.suffix ? (
                    <span className='ml-[2px] text-[0.42em] font-semibold italic text-[#c7cec0]'>
                      {item.suffix}
                    </span>
                  ) : null}
                </dd>
                <dt className='mt-3 text-[12.5px] font-normal tracking-[0.01em] text-[#8d9385]'>
                  {label}
                </dt>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
