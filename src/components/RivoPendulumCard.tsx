import { useState } from 'react'
import { PendulumWipeHero } from '@/components/ui/pendulum-wipe-hero'
import { useLanguage } from '@/lib/i18n'

export default function RivoPendulumCard() {
  const { t } = useLanguage()
  const [bagCount, setBagCount] = useState(3)

  return (
    <div className='about-pendulum-frame'>
      <PendulumWipeHero
        height='100%'
        brand='RIVO'
        links={t.about.pendulum.links}
        questions={t.about.pendulum.questions}
        answers={t.about.pendulum.answers}
        tagline={t.about.pendulum.tagline}
        ctaLabel={t.about.pendulum.ctaLabel}
        ctaHref='#faq'
        bagCount={bagCount}
        onBag={() => setBagCount((count) => (count % 9) + 1)}
        onSearch={() => {
          document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />
    </div>
  )
}
