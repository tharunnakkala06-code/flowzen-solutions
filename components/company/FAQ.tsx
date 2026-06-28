'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How long does implementation take?',
    a: 'Implementation timelines vary depending on the complexity of your existing operations and the scope of the system being designed. A standard engagement typically takes between 2 to 4 weeks from the initial discovery session to full deployment. We provide a clear project timeline during the design phase so there are no surprises.',
  },
  {
    q: 'Can you integrate with existing CRM software?',
    a: 'Yes. We work with the tools your business already uses. Whether your team operates on a proprietary CRM, a general-purpose platform, or a combination of tools, we design systems that integrate with your existing infrastructure — not against it. We assess your current stack during the Understand phase and design accordingly.',
  },
  {
    q: 'Can workflows be customised?',
    a: 'Every system we design is tailored to your specific business operations. We do not apply templates or generic solutions. The design phase is dedicated entirely to understanding how your business operates and creating a system that fits your team, your processes, and your goals.',
  },
  {
    q: 'How does onboarding work?',
    a: 'Once a system is deployed, your team receives structured documentation, video walkthroughs, and a dedicated onboarding session. We ensure every team member understands how to operate the new system before we consider the implementation complete. Ongoing support is available as part of the Refine phase.',
  },
  {
    q: 'How is support provided?',
    a: 'Support is provided through a dedicated communication channel with your assigned contact at FLOWZEN SOLUTIONS. We offer scheduled review sessions during the Refine phase to monitor system performance and optimise workflows based on real operational data. Our goal is a long-term systems partnership — not a one-time project delivery.',
  },
]

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        borderColor: open ? 'rgba(47,128,255,0.2)' : undefined,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-8 py-6 text-left gap-4 hover:bg-white/[0.02] transition-colors duration-200"
        id={`faq-${index}`}
        aria-expanded={open}
      >
        <span className="font-outfit font-semibold text-[17px] text-white leading-snug pr-4">
          {item.q}
        </span>
        <div
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: open ? 'linear-gradient(135deg, #2F80FF, #63C5FF)' : 'rgba(47,128,255,0.08)',
            border: '1px solid rgba(47,128,255,0.2)',
          }}
        >
          {open
            ? <Minus size={12} className="text-white" />
            : <Plus size={12} className="text-[#63C5FF]" />
          }
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-7 pt-0">
              <div className="w-full h-px mb-5" style={{ background: 'rgba(255,255,255,0.06)' }} />
              <p className="text-[15px] text-zinc-400 leading-relaxed font-inter">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section
      className="relative section-padding"
      style={{ background: '#050A13' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />

      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #63C5FF, #2F80FF)' }} />
            <span className="text-[12px] font-inter font-semibold tracking-[0.15em] uppercase text-zinc-500">
              FAQ
            </span>
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #2F80FF, #63C5FF)' }} />
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            Common <span className="text-gradient">Questions.</span>
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
