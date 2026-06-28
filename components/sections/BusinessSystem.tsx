'use client'

import { motion } from 'framer-motion'

const steps = [
  { label: 'Lead Enquiry', desc: 'Client contacts the business via website, WhatsApp, or call.' },
  { label: 'Instant Response', desc: 'Automated acknowledgement sent immediately, no delay.' },
  { label: 'Lead Qualification', desc: 'System captures key data and scores the lead automatically.' },
  { label: 'CRM Organisation', desc: 'Lead is logged, tagged, and organised in the CRM pipeline.' },
  { label: 'Appointment Scheduling', desc: 'Booking link sent, calendar synced, confirmation delivered.' },
  { label: 'Sales Team Notification', desc: 'Relevant team member alerted with full lead context.' },
  { label: 'Automated Follow-up', desc: 'Structured follow-up sequence runs based on lead status.' },
  { label: 'Business Growth', desc: 'More conversions. Less manual work. Scalable operations.' },
]

export default function BusinessSystem() {
  return (
    <section
      className="relative section-padding overflow-hidden"
      style={{ background: '#0D1525' }}
    >
      {/* Grid BG */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(47,128,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #63C5FF, #2F80FF)' }} />
            <span className="text-[12px] font-inter font-semibold tracking-[0.15em] uppercase text-zinc-500">
              Our Business System
            </span>
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #2F80FF, #63C5FF)' }} />
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            One Connected <span className="text-gradient">Business System.</span>
          </h2>
          <p className="mt-4 text-[17px] text-zinc-500 max-w-xl mx-auto font-inter font-light">
            From first contact to follow-up — every step connected, automated, and consistent.
          </p>
        </motion.div>

        {/* Workflow */}
        <div className="flex flex-col items-center max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col items-center w-full"
            >
              {/* Step card */}
              <div
                className="w-full glass-card glass-card-hover rounded-2xl px-8 py-5 flex items-center gap-5 group cursor-default"
                style={{
                  borderColor: i === steps.length - 1 ? 'rgba(47,128,255,0.3)' : undefined,
                  background: i === steps.length - 1 ? 'rgba(47,128,255,0.06)' : undefined,
                }}
              >
                {/* Step number */}
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-[13px] font-outfit font-bold transition-all duration-300 group-hover:scale-105"
                  style={{
                    background: i === steps.length - 1
                      ? 'linear-gradient(135deg, #2F80FF, #63C5FF)'
                      : 'rgba(47,128,255,0.1)',
                    border: '1px solid rgba(47,128,255,0.25)',
                    color: i === steps.length - 1 ? '#fff' : '#63C5FF',
                    boxShadow: i === steps.length - 1 ? '0 0 20px rgba(47,128,255,0.3)' : 'none',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="font-outfit font-semibold text-[16px] text-white">
                    {step.label}
                  </div>
                  <div className="font-inter text-[13px] text-zinc-500 mt-0.5 leading-relaxed">
                    {step.desc}
                  </div>
                </div>

                {/* Right indicator */}
                {i < steps.length - 1 && (
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(47,128,255,0.4)' }} />
                )}
                {i === steps.length - 1 && (
                  <div
                    className="flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-inter font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, #2F80FF, #63C5FF)' }}
                  >
                    Outcome
                  </div>
                )}
              </div>

              {/* Connector */}
              {i < steps.length - 1 && (
                <div className="flex flex-col items-center my-1">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.3 }}
                    className="w-px h-8 origin-top"
                    style={{ background: 'linear-gradient(180deg, rgba(47,128,255,0.5), rgba(47,128,255,0.15))' }}
                  />
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: 'rgba(47,128,255,0.5)' }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
