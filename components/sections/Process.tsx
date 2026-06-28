'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Understand',
    desc: 'We analyse your existing business operations in detail — how enquiries are handled, where leads are tracked, how your team communicates, and where friction exists.',
    accent: '#63C5FF',
  },
  {
    number: '02',
    title: 'Design',
    desc: 'We create a tailored business system that fits your existing tools, team structure, and operational goals — not a generic template.',
    accent: '#4A9FFF',
  },
  {
    number: '03',
    title: 'Deploy',
    desc: 'We implement the system with minimal disruption to your daily operations. Your team receives clear documentation and onboarding support.',
    accent: '#3D8FFF',
  },
  {
    number: '04',
    title: 'Refine',
    desc: 'We continuously monitor and optimise workflows based on real operational data, ensuring the system improves as your business evolves.',
    accent: '#2F80FF',
  },
]

export default function Process() {
  return (
    <section
      id="process"
      className="relative section-padding overflow-hidden"
      style={{ background: '#0D1525' }}
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(47,128,255,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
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
              Implementation Process
            </span>
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #2F80FF, #63C5FF)' }} />
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            How We <span className="text-gradient">Implement.</span>
          </h2>
          <p className="mt-4 text-[17px] text-zinc-500 max-w-lg mx-auto font-inter font-light">
            A structured four-phase approach that delivers measurable results with minimal disruption.
          </p>
        </motion.div>

        {/* Process cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-card glass-card-hover rounded-2xl p-8 group relative overflow-hidden"
            >
              {/* Background number watermark */}
              <div
                className="absolute -top-4 -right-2 font-outfit font-black text-[80px] leading-none pointer-events-none select-none opacity-[0.04]"
                style={{ color: step.accent }}
              >
                {step.number}
              </div>

              {/* Top accent line */}
              <div
                className="w-8 h-0.5 rounded-full mb-6 transition-all duration-300 group-hover:w-14"
                style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)` }}
              />

              {/* Number */}
              <div
                className="font-outfit font-bold text-[13px] tracking-[0.1em] mb-4"
                style={{ color: step.accent }}
              >
                {step.number}
              </div>

              {/* Title */}
              <h3 className="font-outfit font-bold text-[24px] text-white mb-4 leading-tight">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[14px] text-zinc-500 leading-relaxed font-inter">
                {step.desc}
              </p>

              {/* Bottom connector (not on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2.5 w-5 h-px z-10"
                  style={{ background: `linear-gradient(90deg, ${step.accent}80, transparent)` }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
