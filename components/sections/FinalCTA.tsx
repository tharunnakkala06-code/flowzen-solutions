'use client'

import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: '#0D1525' }}
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Large ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none orb-pulse"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(47,128,255,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Top border glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(47,128,255,0.4), transparent)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-[12px] font-inter font-semibold tracking-widest uppercase"
            style={{
              background: 'rgba(47,128,255,0.08)',
              border: '1px solid rgba(47,128,255,0.2)',
              color: '#63C5FF',
            }}
          >
            Ready to Begin
          </div>

          {/* Headline */}
          <h2 className="font-outfit font-bold text-[48px] md:text-[64px] leading-tight tracking-tight text-white mb-6">
            Let&apos;s Build Better <br />
            <span className="text-gradient">Business Systems.</span>
          </h2>

          {/* Subheading */}
          <p className="text-[18px] text-zinc-400 max-w-xl mx-auto leading-relaxed font-inter font-light mb-12">
            Book a consultation to discuss how your current operations can become more efficient and scalable.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://calendly.com/flowzensolutions/30min"
              target="_blank"
              rel="noopener noreferrer"
              id="cta-book-consultation"
              className="group relative inline-flex items-center gap-2.5 px-10 py-4.5 rounded-xl text-[16px] font-inter font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-zen-glow"
              style={{
                padding: '18px 40px',
                background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
                boxShadow: '0 0 0 1px rgba(47,128,255,0.4), 0 8px 40px rgba(47,128,255,0.3)',
              }}
            >
              <span className="relative z-10">Book Consultation</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>

            <a
              href="https://wa.me/919014030392?text=Hi%2C%20I%27m%20interested%20in%20learning%20more%20about%20FLOWZEN%20SOLUTIONS."
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp"
              className="inline-flex items-center gap-2.5 rounded-xl text-[16px] font-inter font-medium text-zinc-300 hover:text-white transition-all duration-300 hover:bg-white/[0.04]"
              style={{
                padding: '18px 32px',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <MessageCircle size={18} className="text-green-400" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Trust note */}
          <p className="mt-10 text-[13px] text-zinc-600 font-inter">
            No sales pitch. No pressure. Just a focused conversation about your operations.
          </p>
        </motion.div>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(47,128,255,0.2), transparent)' }} />
    </section>
  )
}
