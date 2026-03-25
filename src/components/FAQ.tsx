import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What areas do you serve?',
    a: 'We serve Orlando and all of Central Florida, including Winter Park, Windermere, Lake Nona, Ocoee, Altamonte Springs, Apopka, Eustis, Winter Springs, Winter Garden, Longwood, Lake Mary, Oviedo, Sanford, and Sorrento.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Yes — we provide free quotes within one hour of your call. Our transparent pricing means no hidden fees and no surprises when the job is done.',
  },
  {
    q: 'Is a down payment required?',
    a: 'No. We never require a down payment. We believe in earning your trust through quality work first. You pay when the job is completed to your satisfaction.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Absolutely. Paisley Painting is fully licensed and insured. We carry comprehensive liability and workers\' compensation coverage for your peace of mind.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Project timelines vary by scope. A single room typically takes 1-2 days, while a full exterior can take 3-5 days. We provide an accurate timeline with your free quote.',
  },
  {
    q: 'Do you handle surface prep and repairs?',
    a: 'Yes. Proper preparation is key to a lasting finish. We handle power washing, scraping, sanding, patching, priming, and caulking before any paint goes on.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28 bg-navy-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="border border-white/5 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-navy-800/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-200 pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-gray-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
