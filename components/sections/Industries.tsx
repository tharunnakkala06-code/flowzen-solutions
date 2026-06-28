'use client'

import { motion } from 'framer-motion'
import { Building2, Layers, HardHat, Briefcase, Users } from 'lucide-react'

const industries = [
  { label: 'Real Estate Agencies', icon: Building2 },
  { label: 'Property Developers', icon: Layers },
  { label: 'Builders', icon: HardHat },
  { label: 'Commercial Real Estate', icon: Briefcase },
  { label: 'Channel Partners', icon: Users },
]

export default function Industries() {
  return (
    <section
      className="relative py-24"
      style={{ background: '#050A13' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-[12px] font-inter font-semibold tracking-[0.15em] uppercase text-zinc-600">
            Industries We Serve
          </span>
          <h2 className="mt-3 font-outfit font-bold text-[32px] md:text-[40px] tracking-tight text-white">
            Built for <span className="text-gradient">Real Estate.</span>
          </h2>
        </motion.div>

        {/* Industry pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {industries.map((industry, i) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="industry-pill flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#0D1525]/80 cursor-default"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(47,128,255,0.08)',
                    border: '1px solid rgba(47,128,255,0.12)',
                  }}
                >
                  <Icon size={14} className="text-[#63C5FF]" />
                </div>
                <span className="font-inter font-medium text-[15px] text-zinc-300 whitespace-nowrap">
                  {industry.label}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
