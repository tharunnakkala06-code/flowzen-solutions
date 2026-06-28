'use client'

import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

const challenges = [
  { title: 'Missed Enquiries', desc: 'Potential clients reach out and receive no response due to manual handling gaps.' },
  { title: 'Delayed Customer Response', desc: 'Response times extend beyond what clients expect, resulting in lost opportunities.' },
  { title: 'Manual Lead Tracking', desc: 'Leads managed across spreadsheets and notes with no centralised system.' },
  { title: 'Inconsistent Follow-up', desc: 'No structured follow-up process means leads go cold without engagement.' },
  { title: 'Disconnected Workflows', desc: 'Tools and teams operate in silos, creating unnecessary friction in daily operations.' },
  { title: 'Repetitive Administrative Work', desc: 'Staff time spent on tasks that could be handled by well-designed systems.' },
]

export default function BusinessChallenges() {
  return (
    <section
      id="solutions"
      className="relative section-padding"
      style={{ background: '#050A13' }}
    >
      {/* Top separator line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #63C5FF, #2F80FF)' }} />
            <span className="text-[12px] font-inter font-semibold tracking-[0.15em] uppercase text-zinc-500">
              Business Challenges
            </span>
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            Operational Friction <br />
            <span className="text-gradient">Slows Business Growth.</span>
          </h2>
        </motion.div>

        {/* Challenge cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {challenges.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-7"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                  style={{
                    background: 'rgba(47,128,255,0.08)',
                    border: '1px solid rgba(47,128,255,0.15)',
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'linear-gradient(135deg, #63C5FF, #2F80FF)' }} />
                </div>
                <div>
                  <h3 className="font-outfit font-semibold text-[16px] text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-zinc-500 leading-relaxed font-inter">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
