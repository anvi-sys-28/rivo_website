import SlitTypeFaq, { type FaqItem } from '@/components/ui/slit-type-faq'
import { useLanguage } from '@/lib/i18n'
import { useAppModal } from '@/components/RivoAppModal'

const RIVO_CATEGORIES = ['Orders', 'Delivery', 'Partners', 'Payments']

export default function RivoFaq() {
  const { t } = useLanguage()
  const { openAppModal } = useAppModal()

  const items: FaqItem[] = t.closing.faqs.map((item, idx) => ({
    question: item.q,
    answer: item.a,
    category: RIVO_CATEGORIES[idx % RIVO_CATEGORIES.length],
  }))

  return (
    <div id='faq'>
      <SlitTypeFaq
        items={items}
        headline={t.faq.headline}
        intro={t.faq.intro}
        ticker={t.faq.ticker}
        searchLabel={t.faq.searchLabel}
        categories={RIVO_CATEGORIES}
        idPrefix='faq-'
        defaultOpen={0}
        copyLinks
        palette={{ paper: '#f6f4f0', ink: '#171412', onInk: '#f6f4f0' }}
        theme='light'
        contact={{
          prompt: t.faq.contactPrompt,
          label: t.faq.contactLabel,
          href: '#footer',
          onClick: (e) => {
            e.preventDefault()
            openAppModal()
          },
        }}
        displayFont='"Inter", "Inter Tight", ui-sans-serif, system-ui, sans-serif'
        textFont='"Figtree", "Inter Tight", ui-sans-serif, system-ui, sans-serif'
      />
    </div>
  )
}
