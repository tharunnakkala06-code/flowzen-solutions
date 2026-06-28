'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Process', href: '/#process' },
  { label: 'Company', href: '/company' },
  { label: 'Contact', href: '/company#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'nav-blur bg-[#050A13]/80 border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center gap-2">
              {/* FZ Monogram */}
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#63C5FF] to-[#2F80FF] opacity-20 group-hover:opacity-30 transition-opacity" />
                <span className="relative font-outfit font-800 text-lg bg-gradient-to-br from-[#63C5FF] to-[#2F80FF] bg-clip-text text-transparent leading-none select-none">
                  FZ
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-outfit font-semibold text-[15px] text-zen-text-primary tracking-wide">
                  FLOWZEN
                </span>
                <span className="font-inter font-light text-[10px] text-zen-text-secondary tracking-[0.2em] uppercase">
                  SOLUTIONS
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14px] font-inter font-medium text-zen-text-secondary hover:text-zen-text-primary transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="https://calendly.com/flowzensolutions/30min"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-book-consultation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] font-inter font-semibold text-white transition-all duration-300 relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
                boxShadow: '0 0 0 1px rgba(47,128,255,0.3), 0 4px 16px rgba(47,128,255,0.2)',
              }}
            >
              <span className="relative z-10">Book Consultation</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#63C5FF] to-[#2F80FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-zen-text-secondary hover:text-white transition-colors"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden glass-card rounded-xl mx-0 mb-4 overflow-hidden">
            <div className="flex flex-col divide-y divide-white/[0.06]">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-6 py-4 text-[15px] font-inter font-medium text-zen-text-secondary hover:text-white hover:bg-white/[0.03] transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="p-4">
                <a
                  href="https://calendly.com/flowzensolutions/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 rounded-lg text-[14px] font-semibold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #2F80FF 0%, #1a5fd4 100%)',
                    boxShadow: '0 4px 16px rgba(47,128,255,0.25)',
                  }}
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
