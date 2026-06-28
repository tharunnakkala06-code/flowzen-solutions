'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const pillars = [
  {
    label: 'We don\'t sell software.',
    desc: 'Our deliverable is a business system — not a product licence or a SaaS subscription.',
  },
  {
    label: 'We don\'t sell chatbots.',
    desc: 'We design workflow architecture — tools that connect your operations end to end.',
  },
  {
    label: 'We design practical systems.',
    desc: 'Everything we build is grounded in how your business actually operates.',
  },
]

export default function CompanyHero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24"
      style={{ background: '#050A13' }}
    >
      {/* Animated grid */}
      <div className="absolute inset-0 grid-animated opacity-40" />

      {/* Glow */}
      <div
        className="absolute top-1/3 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at right, rgba(47,128,255,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Main content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-[12px] font-inter font-semibold tracking-widest uppercase"
              style={{
                background: 'rgba(47,128,255,0.08)',
                border: '1px solid rgba(47,128,255,0.2)',
                color: '#63C5FF',
              }}
            >
              Company
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-outfit font-bold text-[48px] md:text-[62px] leading-[1.05] tracking-tight text-white mb-8"
            >
              Building Systems,{' '}
              <br />
              <span className="text-gradient">Not Software.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-[18px] text-zinc-400 leading-relaxed font-inter font-light mb-10 max-w-lg"
            >
              FLOWZEN SOLUTIONS helps businesses improve operational efficiency through intelligent business systems.
              Our work is grounded in understanding how businesses actually operate — not in selling tools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="https://calendly.com/flowzensolutions/30min"
                target="_blank"
                rel="noopener noreferrer"
                id="company-book-consultation"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-[15px] font-inter font-semibold text-white relative overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
                  boxShadow: '0 0 0 1px rgba(47,128,255,0.3), 0 8px 32px rgba(47,128,255,0.25)',
                }}
              >
                <span className="relative z-10">Book Consultation</span>
                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Right — Pillar cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4"
          >
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-7"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 mt-0.5 w-2 h-2 rounded-full"
                    style={{ background: 'linear-gradient(135deg, #63C5FF, #2F80FF)', marginTop: '6px' }}
                  />
                  <div>
                    <div className="font-outfit font-semibold text-[17px] text-white mb-2">
                      {pillar.label}
                    </div>
                    <div className="text-[14px] text-zinc-500 font-inter leading-relaxed">
                      {pillar.desc}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Tagline card */}
            <div
              className="rounded-2xl p-6 flex items-center gap-4"
              style={{
                background: 'rgba(47,128,255,0.06)',
                border: '1px solid rgba(47,128,255,0.15)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-outfit font-bold text-white text-sm"
                style={{ background: 'linear-gradient(135deg, #2F80FF, #63C5FF)' }}
              >
                FZ
              </div>
              <div>
                <div className="font-outfit font-semibold text-[15px] text-white">FLOWZEN SOLUTIONS</div>
                <div className="text-[13px] text-zinc-500 font-inter italic tracking-wide">understand. Optimize. Grow.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
