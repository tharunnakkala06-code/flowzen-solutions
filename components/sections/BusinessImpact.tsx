'use client'

import { motion } from 'framer-motion'
import { Zap, LayoutList, TrendingUp, Clock, MessageSquare, GitBranch } from 'lucide-react'

const impacts = [
  {
    icon: Zap,
    title: 'Faster Response Consistency',
    desc: 'Every enquiry receives a timely, structured response — regardless of team availability.',
  },
  {
    icon: LayoutList,
    title: 'Better Lead Organisation',
    desc: 'All leads centralised, categorised, and accessible — no spreadsheets, no gaps.',
  },
  {
    icon: TrendingUp,
    title: 'Improved Operational Efficiency',
    desc: 'Fewer manual handoffs, clearer processes, and measurable workflow improvements.',
  },
  {
    icon: Clock,
    title: 'Reduced Manual Workload',
    desc: 'Routine tasks handled by the system, freeing your team for higher-value work.',
  },
  {
    icon: MessageSquare,
    title: 'Better Customer Communication',
    desc: 'Consistent, professional communication at every touchpoint of the client journey.',
  },
  {
    icon: GitBranch,
    title: 'Scalable Business Systems',
    desc: 'Systems designed to grow with your business — no redesign needed at scale.',
  },
]

export default function BusinessImpact() {
  return (
    <section
      className="relative section-padding"
      style={{ background: '#050A13' }}
    >
      {/* Top separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #63C5FF, #2F80FF)' }} />
            <span className="text-[12px] font-inter font-semibold tracking-[0.15em] uppercase text-zinc-500">
              Business Impact
            </span>
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #2F80FF, #63C5FF)' }} />
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            Systems That <span className="text-gradient">Deliver Outcomes.</span>
          </h2>
          <p className="mt-4 text-[17px] text-zinc-500 max-w-lg mx-auto font-inter font-light">
            Measurable improvements in how your business operates — not promises, but structural results.
          </p>
        </motion.div>

        {/* Impact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {impacts.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="glass-card glass-card-hover rounded-2xl p-7 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105"
                  style={{
                    background: 'rgba(47,128,255,0.08)',
                    border: '1px solid rgba(47,128,255,0.15)',
                  }}
                >
                  <Icon
                    size={18}
                    style={{
                      stroke: 'url(#blue-gradient)',
                      color: '#63C5FF',
                    }}
                    className="text-[#63C5FF]"
                  />
                </div>
                <h3 className="font-outfit font-semibold text-[17px] text-white mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] text-zinc-500 leading-relaxed font-inter">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
