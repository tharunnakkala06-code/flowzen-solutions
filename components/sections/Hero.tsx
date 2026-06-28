'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#050A13' }}
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-animated opacity-60" />

      {/* Ambient glow orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full orb-pulse pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(47,128,255,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99,197,255,0.06) 0%, transparent 70%)',
          animation: 'orbPulse 8s ease-in-out infinite 2s',
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large diamond */}
        <div
          className="float-b absolute top-[15%] right-[8%] w-16 h-16 opacity-20"
          style={{
            background: 'linear-gradient(135deg, rgba(47,128,255,0.4), transparent)',
            border: '1px solid rgba(47,128,255,0.3)',
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          }}
        />
        {/* Small hexagon */}
        <div
          className="float-a absolute top-[30%] left-[6%] w-10 h-10 opacity-15"
          style={{
            background: 'linear-gradient(135deg, rgba(99,197,255,0.3), transparent)',
            border: '1px solid rgba(99,197,255,0.2)',
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          }}
        />
        {/* Triangle */}
        <div
          className="float-c absolute bottom-[25%] left-[12%] w-12 h-12 opacity-10"
          style={{
            border: '1px solid rgba(47,128,255,0.25)',
            clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            background: 'rgba(47,128,255,0.1)',
          }}
        />
        {/* Small square */}
        <div
          className="float-a absolute top-[20%] left-[20%] w-6 h-6 opacity-20 rotate-45"
          style={{ border: '1px solid rgba(99,197,255,0.3)' }}
        />
        {/* Dot grid */}
        <div
          className="float-b absolute top-[60%] right-[15%] w-24 h-24 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(rgba(47,128,255,0.8) 1.5px, transparent 1.5px)',
            backgroundSize: '10px 10px',
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-inter font-medium tracking-widest uppercase"
            style={{
              background: 'rgba(47,128,255,0.08)',
              border: '1px solid rgba(47,128,255,0.2)',
              color: '#63C5FF',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#63C5FF]" style={{ animation: 'orbPulse 2s ease-in-out infinite' }} />
            Business Systems Consulting
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-outfit font-bold text-[52px] md:text-[72px] lg:text-[82px] leading-[1.05] tracking-tight mb-8"
        >
          <span className="text-white">Operational Systems</span>
          <br />
          <span className="text-white">for </span>
          <span className="text-gradient">High-Performing</span>
          <br />
          <span className="text-white">Real Estate</span>
          <span className="text-white"> Businesses.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl mx-auto text-[17px] md:text-[19px] text-zinc-400 leading-relaxed mb-12 font-inter font-light"
        >
          FLOWZEN SOLUTIONS designs intelligent business systems that help real estate businesses
          improve customer communication, streamline operations, reduce manual work,
          and build scalable workflows.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://calendly.com/flowzensolutions/30min"
            target="_blank"
            rel="noopener noreferrer"
            id="hero-book-consultation"
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-[15px] font-inter font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-zen-glow"
            style={{
              background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
              boxShadow: '0 0 0 1px rgba(47,128,255,0.4), 0 8px 32px rgba(47,128,255,0.3)',
            }}
          >
            <span className="relative z-10">Book Consultation</span>
            <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-200" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="#process"
            id="hero-explore-process"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-[15px] font-inter font-medium text-zinc-300 hover:text-white transition-all duration-300 hover:bg-white/[0.04]"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            Explore Process
            <ChevronDown size={16} className="text-zinc-500" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[11px] text-zinc-600 tracking-[0.15em] uppercase font-inter">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
