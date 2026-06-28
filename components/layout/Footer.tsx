import Link from 'next/link'
import { Linkedin, Mail, Phone, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="relative border-t"
      style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#050A13' }}
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#2F80FF]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(99,197,255,0.15), rgba(47,128,255,0.05))' }}>
                <span className="font-outfit font-bold text-sm bg-gradient-to-br from-[#63C5FF] to-[#2F80FF] bg-clip-text text-transparent">FZ</span>
              </div>
              <div>
                <div className="font-outfit font-semibold text-sm text-white tracking-wide">FLOWZEN</div>
                <div className="font-inter font-light text-[9px] text-zinc-500 tracking-[0.2em] uppercase">SOLUTIONS</div>
              </div>
            </div>
            <p className="text-[14px] text-zinc-500 leading-relaxed max-w-[240px]">
              Intelligent business systems for high-performing real estate businesses.
            </p>
            <p className="text-[12px] font-inter text-zinc-600 italic tracking-wide">
              understand. Optimize. Grow.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-inter font-semibold text-zinc-500 tracking-[0.15em] uppercase">Navigation</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Solutions', href: '/#solutions' },
                { label: 'Process', href: '/#process' },
                { label: 'Company', href: '/company' },
                { label: 'Contact', href: '/company#contact' },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[14px] text-zinc-500 hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-inter font-semibold text-zinc-500 tracking-[0.15em] uppercase">Contact</h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:tharunservices@gmail.com"
                className="flex items-center gap-2.5 text-[14px] text-zinc-500 hover:text-white transition-colors duration-200 group"
              >
                <Mail size={14} className="text-[#2F80FF] flex-shrink-0" />
                tharunservices@gmail.com
              </a>
              <a
                href="tel:+919014030392"
                className="flex items-center gap-2.5 text-[14px] text-zinc-500 hover:text-white transition-colors duration-200"
              >
                <Phone size={14} className="text-[#2F80FF] flex-shrink-0" />
                +91 90140 30392
              </a>
              <a
                href="https://www.linkedin.com/in/tharunnakkala06"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[14px] text-zinc-500 hover:text-white transition-colors duration-200"
              >
                <Linkedin size={14} className="text-[#2F80FF] flex-shrink-0" />
                LinkedIn – Tharun N
              </a>
              <a
                href="https://calendly.com/flowzensolutions/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[14px] text-[#63C5FF] hover:text-[#2F80FF] transition-colors duration-200"
              >
                <ExternalLink size={14} className="flex-shrink-0" />
                Book a Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-[13px] text-zinc-600">
            © {new Date().getFullYear()} FLOWZEN SOLUTIONS. All rights reserved.
          </p>
          <p className="text-[13px] text-zinc-600">
            Founded by{' '}
            <a
              href="https://www.linkedin.com/in/tharunnakkala06"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              Tharun N
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
