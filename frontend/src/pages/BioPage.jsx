import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { THEMES } from '../data/themes'
import { SOCIAL_PLATFORMS, APP } from '../data/config'
import { profiles as profilesApi, analytics } from '../lib/api'

function isLinkVisible(link) {
  if (!link.active && link.active !== undefined) return false
  const now = Date.now()
  if (link.scheduleStart && new Date(link.scheduleStart).getTime() > now) return false
  if (link.scheduleEnd   && new Date(link.scheduleEnd).getTime()   < now) return false
  return true
}

function isYouTubeUrl(url) {
  return /youtube\.com|youtu\.be/.test(url)
}
function isSpotifyUrl(url) {
  return /open\.spotify\.com/.test(url)
}
function youtubeEmbedUrl(url) {
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}
function spotifyEmbedUrl(url) {
  return url.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0]
}

// ── Password modal ────────────────────────────────────────────────────────────
function PasswordModal({ link, onClose, onUnlock }) {
  const [pw, setPw]   = useState('')
  const [err, setErr] = useState('')

  const check = () => {
    if (pw === link.password) { onUnlock(link.url); onClose() }
    else { setErr('Incorrect password. Try again.'); setPw('') }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-7 w-full max-w-xs shadow-2xl text-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-3xl mb-3">🔒</div>
        <div className="font-black text-gray-900 mb-1">{link.label}</div>
        <p className="text-[0.8rem] text-gray-400 mb-5">This link is password protected.</p>
        <input
          value={pw} onChange={e => { setPw(e.target.value); setErr('') }}
          onKeyDown={e => e.key === 'Enter' && check()}
          type="password" placeholder="Enter password"
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-center outline-none focus:border-indigo-400 mb-2"
          autoFocus
        />
        {err && <p className="text-red-500 text-[0.75rem] mb-2">{err}</p>}
        <button onClick={check}
          className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl border-none cursor-pointer text-sm mt-1">
          Unlock →
        </button>
        <button onClick={onClose}
          className="mt-2 text-[0.78rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-600">
          Cancel
        </button>
      </motion.div>
    </div>
  )
}

// ── Email capture widget ──────────────────────────────────────────────────────
function EmailWidget({ settings, handle, linkId }) {
  const [email, setEmail] = useState('')
  const [done, setDone]   = useState(false)
  const { title = 'Join my newsletter', placeholder = 'Enter your email', btnText = 'Subscribe', color } = settings

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    analytics.captureEmail(handle, linkId, email, null).catch(() => {})
    setDone(true)
  }

  return (
    <div className="rounded-2xl overflow-hidden mt-2" style={{ border: `1.5px solid ${color}40`, background: `${color}12` }}>
      <div className="px-5 py-4 text-center">
        <div className="font-bold text-sm mb-1" style={{ color }}>{title}</div>
        {done ? (
          <div className="text-sm font-semibold text-green-600">✓ You're subscribed!</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2 mt-2">
            <input
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder={placeholder} type="email"
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-400"
            />
            <button type="submit"
              className="px-4 py-2 rounded-xl text-sm font-bold text-white border-none cursor-pointer"
              style={{ background: color }}>
              {btnText}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Embed player ──────────────────────────────────────────────────────────────
function EmbedPlayer({ url }) {
  if (isYouTubeUrl(url)) {
    const src = youtubeEmbedUrl(url)
    if (!src) return null
    return (
      <div className="rounded-2xl overflow-hidden mt-2" style={{ aspectRatio: '16/9' }}>
        <iframe src={src} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen title="YouTube" />
      </div>
    )
  }
  if (isSpotifyUrl(url)) {
    const src = spotifyEmbedUrl(url)
    return (
      <iframe src={src} width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy" className="rounded-2xl mt-2" style={{ border: 'none' }} title="Spotify" />
    )
  }
  return null
}

// ── Main BioPage ──────────────────────────────────────────────────────────────
export default function BioPage() {
  const { handle }   = useParams()
  const navigate     = useNavigate()
  const [profile, setProfile] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [pwModal, setPwModal]   = useState(null) // link obj
  const [animIn, setAnimIn]     = useState(false)

  useEffect(() => {
    profilesApi.getPublic(handle)
      .then(p => {
        setProfile(p)
        setTimeout(() => setAnimIn(true), 50)
        // Track real page view
        analytics.trackView(handle, document.referrer || null).catch(() => {})
      })
      .catch(() => setNotFound(true))
  }, [handle])

  if (notFound) return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-5 text-center">
      <div className="text-5xl mb-4">🔍</div>
      <h1 className="text-2xl font-black text-gray-900 mb-2">Page not found</h1>
      <p className="text-gray-400 text-sm mb-6">biolinks/{handle} doesn't exist yet.</p>
      <button onClick={() => navigate('/start')}
        className="bg-gray-900 text-white font-bold px-6 py-3 rounded-xl border-none cursor-pointer text-sm">
        Create yours free →
      </button>
    </div>
  )

  if (!profile) return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-indigo-500 animate-spin" />
    </div>
  )

  const theme   = profile.theme || THEMES[0]
  const links   = (profile.links  || []).filter(isLinkVisible)
  const socials = profile.socials || []
  const emailSettings = profile.settings?.emailCapture
  const bookingEnabled = profile.settings?.booking?.enabled

  const openLink = (link) => {
    if (link.password) { setPwModal(link); return }
    if (link.embed) return // handled inline
    analytics.trackClick(handle, link.id).catch(() => {})
    window.open(link.url, '_blank', 'noopener')
  }

  const getSocialUrl = (platformId, value) => {
    if (!value) return '#'
    if (value.startsWith('http')) return value
    const urlMap = {
      instagram: `https://instagram.com/${value.replace('@','')}`,
      x:         `https://x.com/${value.replace('@','')}`,
      tiktok:    `https://tiktok.com/@${value.replace('@','')}`,
      youtube:   value.startsWith('http') ? value : `https://youtube.com/${value}`,
      snapchat:  `https://snapchat.com/add/${value.replace('@','')}`,
      spotify:   value,
      twitch:    `https://twitch.tv/${value.replace('@','')}`,
      linkedin:  value,
      facebook:  value,
      github:    `https://github.com/${value.replace('@','')}`,
      pinterest: value,
      whatsapp:  `https://wa.me/${value.replace(/\D/g,'')}`,
    }
    return urlMap[platformId] || value
  }

  return (
    <>
      <AnimatePresence>
        {pwModal && (
          <PasswordModal
            link={pwModal}
            onClose={() => setPwModal(null)}
            onUnlock={(url) => window.open(url, '_blank', 'noopener')}
          />
        )}
      </AnimatePresence>

      <div
        className="min-h-screen w-full flex flex-col items-center"
        style={{
          background: theme.bg,
          backgroundSize: theme.bgAnim ? '300% 300%' : undefined,
          fontFamily: theme.font || 'Inter, sans-serif',
        }}
      >
        <div className="w-full max-w-md px-5 py-12 flex flex-col items-center">

          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="mb-4"
          >
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name}
                className="w-24 h-24 rounded-full object-cover border-4"
                style={{ borderColor: theme.accent }} />
            ) : (
              <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl border-4"
                style={{ borderColor: theme.accent, background: 'rgba(255,255,255,0.15)' }}>
                👤
              </div>
            )}
          </motion.div>

          {/* Name + bio */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-center mb-5"
          >
            <h1 className="text-xl font-black mb-0.5" style={{ color: theme.text }}>{profile.name}</h1>
            <div className="text-sm font-medium mb-2" style={{ color: theme.accent }}>@{handle}</div>
            {profile.bio && (
              <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: theme.text, opacity: 0.85 }}>{profile.bio}</p>
            )}
          </motion.div>

          {/* Social icons */}
          {socials.filter(s => s.value).length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex gap-3 flex-wrap justify-center mb-6"
            >
              {socials.filter(s => s.value).map(s => {
                const platform = SOCIAL_PLATFORMS.find(p => p.id === s.platformId)
                return (
                  <a key={s.platformId}
                    href={getSocialUrl(s.platformId, s.value)}
                    target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg no-underline transition-transform hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.18)', border: `1.5px solid ${theme.accent}40` }}
                  >
                    {platform?.icon || '🔗'}
                  </a>
                )
              })}
            </motion.div>
          )}

          {/* Links */}
          <div className="w-full flex flex-col gap-3 mb-6">
            {links.map((link, i) => (
              <motion.div
                key={link.id || i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
              >
                {/* Embed link */}
                {link.embed && (isYouTubeUrl(link.url) || isSpotifyUrl(link.url)) ? (
                  <div>
                    {link.label && (
                      <div className="text-xs font-semibold mb-1 px-1" style={{ color: theme.text, opacity: 0.7 }}>{link.label}</div>
                    )}
                    <EmbedPlayer url={link.url} />
                  </div>
                ) : (
                  <button
                    onClick={() => openLink(link)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background: theme.buttonBg,
                      color: theme.buttonText,
                      borderRadius: theme.buttonRadius,
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                    }}
                  >
                    {link.icon && <span>{link.icon}</span>}
                    <span>{link.label}</span>
                    {link.password && <span className="ml-auto text-xs opacity-60">🔒</span>}
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Email capture */}
          {emailSettings?.enabled && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay: 0.6 }} className="w-full mb-4">
              <EmailWidget settings={{ ...emailSettings, color: theme.accent }} />
            </motion.div>
          )}

          {/* Booking CTA */}
          {bookingEnabled && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay: 0.65 }} className="w-full mb-6">
              <a href={`/book/${handle}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 font-bold text-sm no-underline transition-all hover:scale-[1.02]"
                style={{ background: theme.accent, color: '#fff', borderRadius: theme.buttonRadius, boxShadow: '0 2px 12px rgba(0,0,0,0.18)' }}
              >
                📅 Book an Appointment
              </a>
            </motion.div>
          )}

          {/* Powered by footer */}
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-1.5 no-underline mt-4"
            style={{ opacity: 0.5 }}
          >
            <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center text-gray-900 font-black text-[0.45rem]">BL</div>
            <span className="text-[0.72rem] font-semibold" style={{ color: theme.text }}>Powered by {APP.name}</span>
          </motion.a>
        </div>
      </div>
    </>
  )
}
