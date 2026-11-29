'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Calendar, MessageCircle, Send, CheckCircle } from 'lucide-react'
import LocationCard from './LocationCard'

const contactInfo = [
  {
    icon: Phone,
    label: 'Business Phone',
    value: '+91 90140 30392',
    href: 'tel:+919014030392',
    color: '#63C5FF',
  },
  {
    icon: Mail,
    label: 'Business Email',
    value: 'tharunservices@gmail.com',
    href: 'mailto:tharunservices@gmail.com',
    color: '#63C5FF',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Tharun N – FLOWZEN SOLUTIONS',
    href: 'https://www.linkedin.com/in/tharunnakkala06',
    color: '#63C5FF',
  },
  {
    icon: Calendar,
    label: 'Book a Consultation',
    value: 'calendly.com/flowzensolutions',
    href: 'https://calendly.com/flowzensolutions/30min',
    color: '#2F80FF',
  },
]

const industries = [
  'Real Estate Agency',
  'Property Developer',
  'Builder',
  'Commercial Real Estate',
  'Channel Partner',
  'Other',
]

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: '',
    requirement: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="relative section-padding overflow-hidden"
      style={{ background: '#0D1525' }}
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-25" />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(47,128,255,0.07) 0%, transparent 70%)',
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
              Get in Touch
            </span>
            <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #2F80FF, #63C5FF)' }} />
          </div>
          <h2 className="font-outfit font-bold text-[42px] md:text-[52px] leading-tight tracking-tight text-white">
            Start a <span className="text-gradient">Conversation.</span>
          </h2>
          <p className="mt-4 text-[17px] text-zinc-500 max-w-lg mx-auto font-inter font-light">
            Reach out directly or fill in the form — we respond to every enquiry personally.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Founder card + contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Founder card */}
            <div
              className="glass-card rounded-2xl p-8"
              style={{ borderColor: 'rgba(47,128,255,0.15)' }}
            >
              <div className="flex items-center gap-5 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-outfit font-bold text-white flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #2F80FF, #63C5FF)',
                    boxShadow: '0 0 30px rgba(47,128,255,0.3)',
                  }}
                >
                  TN
                </div>
                <div>
                  <div className="font-outfit font-bold text-[20px] text-white">Tharun N</div>
                  <div className="text-[14px] text-zinc-500 font-inter">Founder, FLOWZEN SOLUTIONS</div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'orbPulse 2s ease-in-out infinite' }} />
                    <span className="text-[12px] text-green-400 font-inter">Available for consultations</span>
                  </div>
                </div>
              </div>
              <p className="text-[14px] text-zinc-500 leading-relaxed font-inter">
                I personally handle every initial consultation at FLOWZEN SOLUTIONS. There is no sales team, no automated pitch — just a focused conversation about how your business operates and where systems can help.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-3">
              {contactInfo.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-center gap-4 p-5 glass-card rounded-xl hover:border-[rgba(47,128,255,0.25)] transition-all duration-300 hover:bg-white/[0.02] group"
                    id={`contact-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                      style={{
                        background: 'rgba(47,128,255,0.08)',
                        border: '1px solid rgba(47,128,255,0.15)',
                      }}
                    >
                      <Icon size={15} className="text-[#63C5FF]" />
                    </div>
                    <div>
                      <div className="text-[11px] font-inter font-semibold tracking-wide uppercase text-zinc-600 mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-[14px] font-inter text-zinc-300 group-hover:text-white transition-colors duration-200">
                        {item.value}
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919014030392?text=Hi%2C%20I%27m%20interested%20in%20learning%20more%20about%20FLOWZEN%20SOLUTIONS."
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl text-[15px] font-inter font-medium text-white transition-all duration-300 hover:opacity-90 hover:scale-[1.01]"
              style={{
                background: 'rgba(37,211,102,0.1)',
                border: '1px solid rgba(37,211,102,0.2)',
              }}
            >
              <MessageCircle size={18} className="text-green-400" />
              Chat on WhatsApp
            </a>

            {/* WhatsApp-style location card */}
            <LocationCard />
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            {submitted ? (
              <div className="glass-card rounded-2xl p-12 text-center flex flex-col items-center gap-6 h-full justify-center min-h-[500px]"
                style={{ borderColor: 'rgba(47,128,255,0.2)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #2F80FF, #63C5FF)',
                    boxShadow: '0 0 40px rgba(47,128,255,0.4)',
                  }}
                >
                  <CheckCircle size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-[24px] text-white mb-3">Message Received</h3>
                  <p className="text-[15px] text-zinc-400 font-inter leading-relaxed max-w-sm mx-auto">
                    Thank you for contacting FLOWZEN SOLUTIONS. We&apos;ll get back to you shortly.
                  </p>
                </div>
                <a
                  href="https://calendly.com/flowzensolutions/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[14px] font-inter font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(135deg, #2F80FF, #1a5fd4)',
                    boxShadow: '0 4px 20px rgba(47,128,255,0.25)',
                  }}
                >
                  <Calendar size={15} />
                  Book Your Consultation
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200 focus:ring-1"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        caretColor: '#2F80FF',
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = 'rgba(47,128,255,0.4)'
                        e.target.style.background = 'rgba(47,128,255,0.04)'
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                        e.target.style.background = 'rgba(255,255,255,0.04)'
                      }}
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="company">
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company"
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="email">
                      Business Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 9XXXXXXXXX"
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Industry */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="industry">
                      Industry *
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      value={form.industry}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white outline-none transition-all duration-200 appearance-none cursor-pointer"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: form.industry ? '#F8FAFC' : '#4B5563' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    >
                      <option value="" disabled style={{ background: '#0D1525' }}>Select industry</option>
                      {industries.map(ind => (
                        <option key={ind} value={ind} style={{ background: '#0D1525' }}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  {/* Business Requirement */}
                  <div className="space-y-2">
                    <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="requirement">
                      Business Requirement
                    </label>
                    <input
                      id="requirement"
                      name="requirement"
                      type="text"
                      value={form.requirement}
                      onChange={handleChange}
                      placeholder="e.g. Lead management"
                      className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[12px] font-inter font-semibold text-zinc-500 tracking-wide uppercase" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your current operations and what you're looking to improve..."
                    className="w-full px-4 py-3.5 rounded-xl text-[14px] font-inter text-white placeholder-zinc-600 outline-none transition-all duration-200 resize-none"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(47,128,255,0.4)'; e.target.style.background = 'rgba(47,128,255,0.04)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  id="contact-form-submit"
                  className="group w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-[15px] font-inter font-semibold text-white transition-all duration-300 hover:scale-[1.01] relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
                    boxShadow: '0 4px 20px rgba(47,128,255,0.25)',
                  }}
                >
                  <span className="relative z-10">Send Message</span>
                  <Send size={15} className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-200" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
