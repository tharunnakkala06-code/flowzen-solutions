'use client'

import { motion } from 'framer-motion'
import { MapPin, Share2 } from 'lucide-react'

const MAPS_URL = 'https://maps.app.goo.gl/wGBqrLwrCVe1gepV9'
const PLACE_NAME = 'FLOWZEN SOLUTIONS'
const PLACE_SUBTITLE = 'Our office · Tap to open in Google Maps'

const shareText = `📍 ${PLACE_NAME} – Location\n${MAPS_URL}`
const WHATSAPP_SHARE_URL = `https://wa.me/?text=${encodeURIComponent(shareText)}`

/** Stylised street-map preview drawn in SVG, so no map API key is needed. */
function MapPreview() {
  return (
    <svg viewBox="0 0 320 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="150" fill="#E8EEF3" />
      {/* blocks */}
      <rect x="0" y="0" width="90" height="55" fill="#DDE5EC" />
      <rect x="110" y="0" width="80" height="40" fill="#D4EBD0" />
      <rect x="210" y="0" width="110" height="60" fill="#DDE5EC" />
      <rect x="0" y="75" width="70" height="75" fill="#D4EBD0" />
      <rect x="90" y="60" width="100" height="90" fill="#DDE5EC" />
      <rect x="210" y="80" width="110" height="70" fill="#DDE5EC" />
      {/* water */}
      <path d="M250 150 C 260 120, 300 115, 320 100 L320 150 Z" fill="#B9D7F0" />
      {/* roads */}
      <path d="M0 65 H320" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M100 0 V150" stroke="#FFFFFF" strokeWidth="9" />
      <path d="M200 0 V150" stroke="#FFFFFF" strokeWidth="7" />
      <path d="M0 140 L320 20" stroke="#FCE7A8" strokeWidth="8" />
      <path d="M0 140 L320 20" stroke="#F6D77A" strokeWidth="1" />
      {/* pin shadow + pin */}
      <ellipse cx="160" cy="82" rx="9" ry="3" fill="rgba(0,0,0,0.2)" />
      <path
        d="M160 82 C 160 82, 145 64, 145 55 A15 15 0 0 1 175 55 C175 64, 160 82, 160 82 Z"
        fill="#EA4335"
        stroke="#B3261E"
        strokeWidth="1"
      />
      <circle cx="160" cy="55" r="5.5" fill="#7A1C14" />
    </svg>
  )
}

export default function LocationCard() {
  const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-4 sm:p-5"
      id="contact-location"
      style={{
        // WhatsApp dark chat wallpaper tone
        background: '#0B141A',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="text-[11px] font-inter font-semibold tracking-wide uppercase text-zinc-600 mb-3">
        Visit Us
      </div>

      {/* Outgoing WhatsApp bubble */}
      <div className="flex justify-end">
        <div
          className="relative w-full max-w-[340px] rounded-lg rounded-tr-none p-1 shadow-md"
          style={{ background: '#005C4B' }}
        >
          {/* bubble tail */}
          <span
            className="absolute -right-2 top-0 w-0 h-0"
            style={{
              borderTop: '10px solid #005C4B',
              borderRight: '10px solid transparent',
            }}
          />

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-md overflow-hidden group"
            aria-label={`Open ${PLACE_NAME} in Google Maps`}
          >
            <div className="h-[140px] overflow-hidden">
              <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                <MapPreview />
              </div>
            </div>
            <div className="flex items-center gap-3 px-2.5 py-2.5" style={{ background: '#025144' }}>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#00A884' }}
              >
                <MapPin size={17} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] font-inter font-medium text-[#E9EDEF] truncate">{PLACE_NAME}</div>
                <div className="text-[12px] font-inter text-[#8FB5AC] truncate">{PLACE_SUBTITLE}</div>
              </div>
            </div>
          </a>

          {/* timestamp + read ticks */}
          <div className="flex items-center justify-end gap-1 px-1.5 pt-1 pb-0.5">
            <span className="text-[11px] font-inter text-[#8FB5AC]" suppressHydrationWarning>
              {time}
            </span>
            <svg width="16" height="11" viewBox="0 0 16 11" aria-label="Read">
              <path d="M1 6l3 3 6-7" stroke="#53BDEB" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M6 9l1 0 6-7" stroke="#53BDEB" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="location-directions"
          className="flex items-center justify-center gap-2 py-3 rounded-xl text-[13px] font-inter font-medium text-white transition-all duration-300 hover:bg-white/[0.06]"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <MapPin size={15} className="text-[#63C5FF]" />
          Get Directions
        </a>
        <a
          href={WHATSAPP_SHARE_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="location-share-whatsapp"
          className="flex items-center justify-center gap-2 py-3 rounded-xl text-[13px] font-inter font-medium text-white transition-all duration-300 hover:opacity-90"
          style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}
        >
          <Share2 size={15} className="text-green-400" />
          Share on WhatsApp
        </a>
      </div>
    </motion.div>
  )
}
