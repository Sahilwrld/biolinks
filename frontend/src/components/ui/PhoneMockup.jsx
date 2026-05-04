import { useState, useEffect } from 'react'
import LiveBackground from '../background/LiveBackground'

/**
 * PhoneMockup – renders a realistic phone frame with a live bio page preview.
 * Props:
 *   theme       – theme object
 *   name        – display name string
 *   handle      – @handle string
 *   bio         – short bio line
 *   links       – array of { label, icon? }
 *   socials     – array of emoji strings
 *   size        – 'sm' | 'md' | 'lg'
 *   animated    – bool
 *   showIcons   – bool
 *   className   – extra classes
 */
export default function PhoneMockup({
  theme,
  name = 'Your Name',
  handle = '@yourhandle',
  bio = 'Creator · Educator · Professional',
  links = ['🔗 My Main Link', '📱 Follow Me', '⭐ Featured'],
  socials = ['📸', '▶️', '𝕏', '🎵'],
  size = 'md',
  animated = true,
  showIcons = true,
  className = '',
}) {
  const sizes = {
    sm: { w: 150, h: 300, avatar: 44, name: '0.7rem', link: '0.6rem', pad: '28px 10px 12px' },
    md: { w: 240, h: 480, avatar: 60, name: '0.85rem', link: '0.68rem', pad: '44px 16px 20px' },
    lg: { w: 300, h: 600, avatar: 72, name: '0.95rem', link: '0.72rem', pad: '52px 20px 24px' },
  }
  const s = sizes[size] || sizes.md

  const t = theme || {
    bg: '#111', text: '#fff', subtext: '#888',
    buttonBg: 'rgba(255,255,255,0.15)', buttonText: '#fff',
    buttonRadius: '12px', accent: '#fff', font: 'Inter,sans-serif',
  }

  return (
    <div
      className={`relative flex-shrink-0 ${className}`}
      style={{
        width: s.w,
        height: s.h,
        borderRadius: 36,
        border: '2px solid rgba(255,255,255,0.12)',
        overflow: 'hidden',
        boxShadow: '0 40px 80px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.04)',
        background: t.bg,
        fontFamily: t.font,
      }}
    >
      {/* Dynamic Island */}
      <div
        style={{
          position: 'absolute', top: 10, left: '50%',
          transform: 'translateX(-50%)',
          width: size === 'sm' ? 60 : 90,
          height: size === 'sm' ? 14 : 22,
          background: '#000', borderRadius: 20, zIndex: 20,
        }}
      />

      <LiveBackground
        theme={t}
        animated={animated}
        showIcons={showIcons}
        className="w-full h-full"
      >
        <div
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: s.pad, height: '100%', overflow: 'hidden',
          }}
        >
          {/* Avatar */}
          <div style={{
            width: s.avatar, height: s.avatar, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            border: `2.5px solid ${t.accent}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: s.avatar * 0.5, marginBottom: 8, flexShrink: 0,
          }}>
            👤
          </div>

          {/* Name + handle */}
          <div style={{ fontWeight: 700, fontSize: s.name, color: t.text, textAlign: 'center', marginBottom: 2 }}>
            {name}
          </div>
          <div style={{ fontSize: `calc(${s.name} * 0.82)`, color: t.accent, textAlign: 'center', marginBottom: 4 }}>
            {handle}
          </div>
          <div style={{ fontSize: `calc(${s.name} * 0.78)`, color: t.subtext, textAlign: 'center', marginBottom: 10, lineHeight: 1.4 }}>
            {bio}
          </div>

          {/* Social row */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {socials.slice(0, 4).map((s, i) => (
              <span key={i} style={{ fontSize: '0.9rem', opacity: 0.7 }}>{s}</span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
            {links.slice(0, 4).map((link, i) => (
              <div
                key={i}
                style={{
                  padding: size === 'sm' ? '6px 8px' : '9px 12px',
                  borderRadius: t.buttonRadius,
                  background: t.buttonBg,
                  color: t.buttonText,
                  fontSize: s.link,
                  fontWeight: 600,
                  textAlign: 'center',
                  border: `1px solid ${t.accent}22`,
                  cursor: 'pointer',
                  transition: 'opacity 0.15s',
                }}
              >
                {link}
              </div>
            ))}
          </div>
        </div>
      </LiveBackground>
    </div>
  )
}
