import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import QRCode from 'qrcode'
import { motion, AnimatePresence } from 'framer-motion'
import { APP, SOCIAL_PLATFORMS, PLANS, PLAN_FEATURES } from '../data/config'
import { THEMES } from '../data/themes'
import PhoneMockup from '../components/ui/PhoneMockup'
import { auth as authApi, profiles as profilesApi, links as linksApi, analytics as analyticsApi } from '../lib/api'

const PLAN_LIMITS = {
  standard: { fixedSocials: ['instagram','x','snapchat'], customLinks: 1 },
  creator:  { fixedSocials: ['instagram','x','snapchat','youtube'], customLinks: 8 },
}

// ── Mock data ─────────────────────────────────────────────────────────────
const MOCK_USER = {
  name: 'Alex Rivera',
  handle: 'alexrivera',
  bio: 'Creator · Educator · Building things online 🚀',
  email: 'alex@example.com',
  planId: 'creator',
  yearly: true,
  theme: THEMES[6] || THEMES[0],
  avatar: null,
}

const MOCK_STATS = {
  views: 12840,
  clicks: 3210,
  ctr: 25,
  followers: 48200,
  viewsChange: +18,
  clicksChange: +12,
  ctrChange: -2,
}

const WEEKLY_VIEWS = [420, 580, 490, 720, 860, 640, 540]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const MOCK_LINKS = [
  { id: 1, icon: '🛍️', label: 'My Online Store',     url: 'https://store.alexrivera.com', clicks: 1240, active: true },
  { id: 2, icon: '📚', label: 'Free Course',          url: 'https://course.alexrivera.com', clicks: 890,  active: true },
  { id: 3, icon: '💬', label: 'Join My Community',    url: 'https://discord.gg/alexrivera', clicks: 620,  active: true },
  { id: 4, icon: '📸', label: 'Latest Instagram Post',url: 'https://instagram.com/alexrivera', clicks: 310, active: false },
]

const MOCK_SOCIALS = [
  { platformId: 'instagram', value: '@alexrivera' },
  { platformId: 'youtube',   value: 'youtube.com/alexrivera' },
  { platformId: 'tiktok',    value: '@alexrivera' },
]

const NAV_ITEMS = [
  { id: 'overview',      label: 'Overview',      icon: '◈' },
  { id: 'links',         label: 'Links',          icon: '🔗' },
  { id: 'analytics',     label: 'Analytics',      icon: '📈' },
  { id: 'emailcapture',  label: 'Email Capture',  icon: '📧', proOnly: true },
  { id: 'appointments',  label: 'Appointments',   icon: '📅', proOnly: true },
  { id: 'profile',       label: 'Profile',        icon: '👤' },
  { id: 'settings',      label: 'Settings',       icon: '⚙️' },
]

// ── Sub-components ────────────────────────────────────────────────────────

function ProOnlyGate({ feature }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-5 text-center max-w-md mx-auto">
      <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-4xl mb-6">🔒</div>
      <h2 className="text-2xl font-black text-gray-900 mb-2">{feature}</h2>
      <p className="text-gray-500 text-sm mb-2">This feature is available on Creator Pro only.</p>
      <p className="text-gray-400 text-xs mb-8">Upgrade to unlock email capture, appointment booking, advanced analytics, and more.</p>
      <button className="btn-gradient text-white font-bold px-8 py-3.5 rounded-full border-none cursor-pointer text-sm shadow-lg">
        Upgrade to Creator Pro — $8.59/mo →
      </button>
      <p className="text-[0.72rem] text-gray-400 mt-3">7-day free trial. Cancel anytime.</p>
    </div>
  )
}

function StatCard({ label, value, change, suffix = '' }) {
  const up = change >= 0
  return (
    <div className="card p-5">
      <div className="text-[0.72rem] font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</div>
      <div className="text-2xl font-black text-gray-900 mb-1">
        {typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </div>
      <div className={`text-[0.75rem] font-semibold ${up ? 'text-green-500' : 'text-red-400'}`}>
        {up ? '▲' : '▼'} {Math.abs(change)}% vs last week
      </div>
    </div>
  )
}

function MiniBarChart({ data, labels }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-2 h-20">
      {data.map((v, i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-indigo-500 to-purple-400 transition-all"
            style={{ height: `${(v / max) * 64}px`, minHeight: 4 }}
          />
          <span className="text-[0.6rem] text-gray-400">{labels[i]}</span>
        </div>
      ))}
    </div>
  )
}

// ── Section: Overview ─────────────────────────────────────────────────────

function OverviewSection({ user, links, socials }) {
  const publicUrl  = `${window.location.origin}/u/${user.handle}`
  const [copied, setCopied]     = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [showQr, setShowQr]     = useState(false)

  useEffect(() => {
    QRCode.toDataURL(publicUrl, { width: 240, margin: 2, color: { dark: '#111', light: '#fff' } })
      .then(url => setQrDataUrl(url))
      .catch(() => {})
  }, [publicUrl])

  const previewLinks = links
    .filter(l => l.active && l.label)
    .map(l => `${l.icon} ${l.label}`)

  const previewSocials = socials
    .map(s => SOCIAL_PLATFORMS.find(p => p.id === s.platformId)?.icon || '🔗')

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Public URL bar */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <div className="text-[0.7rem] text-gray-400 font-medium mb-0.5">Your public bio link</div>
            <div className="font-black text-gray-900 text-[1rem] tracking-tight truncate">{publicUrl}</div>
          </div>
          <button
            onClick={handleCopy}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-[0.8rem] font-bold border-none cursor-pointer transition-all ${
              copied ? 'bg-green-100 text-green-700' : 'bg-gray-900 text-white hover:bg-gray-700'
            }`}
          >
            {copied ? '✓ Copied!' : 'Copy link'}
          </button>
          <a
            href={`/u/${user.handle}`}
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 px-4 py-2 rounded-xl text-[0.8rem] font-bold border border-gray-200 text-gray-600 no-underline hover:border-gray-400 transition-colors bg-white"
          >
            Preview ↗
          </a>
          <button
            onClick={() => setShowQr(q => !q)}
            className="flex-shrink-0 px-3 py-2 rounded-xl text-[0.8rem] font-bold border border-gray-200 text-gray-600 bg-white hover:border-gray-400 transition-colors cursor-pointer"
            title="Show QR code"
          >
            QR
          </button>
        </div>

        {/* QR Code panel */}
        {showQr && qrDataUrl && (
          <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-6">
            <img src={qrDataUrl} alt="QR code" className="w-28 h-28 rounded-xl border border-gray-100" />
            <div>
              <div className="font-bold text-gray-900 text-sm mb-1">QR Code</div>
              <p className="text-[0.75rem] text-gray-400 mb-3 leading-relaxed">
                Scan to open your bio page. Print it, share it, or add it to your profile.
              </p>
              <a
                href={qrDataUrl}
                download={`biolinks-qr-${user.handle}.png`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[0.78rem] font-bold bg-gray-900 text-white no-underline hover:bg-gray-700 transition-colors"
              >
                ↓ Download PNG
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Page Views"    value={MOCK_STATS.views}     change={MOCK_STATS.viewsChange} />
        <StatCard label="Link Clicks"   value={MOCK_STATS.clicks}    change={MOCK_STATS.clicksChange} />
        <StatCard label="Click Rate"    value={MOCK_STATS.ctr}       change={MOCK_STATS.ctrChange} suffix="%" />
        <StatCard label="Followers"     value={MOCK_STATS.followers} change={+5} />
      </div>

      {/* Chart + preview row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Views chart */}
        <div className="md:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-gray-900 text-sm">Weekly Views</div>
              <div className="text-[0.75rem] text-gray-400">Last 7 days</div>
            </div>
            <div className="text-2xl font-black text-gray-900">
              {WEEKLY_VIEWS.reduce((a, b) => a + b, 0).toLocaleString()}
            </div>
          </div>
          <MiniBarChart data={WEEKLY_VIEWS} labels={DAYS} />
        </div>

        {/* Phone preview */}
        <div className="card p-5 flex flex-col items-center justify-center gap-3">
          <div className="text-[0.72rem] font-semibold text-gray-400 uppercase tracking-wider">Live Preview</div>
          <PhoneMockup
            theme={user.theme}
            name={user.name}
            handle={`@${user.handle}`}
            bio={user.bio}
            links={previewLinks.length > 0 ? previewLinks : ['🔗 Add your first link']}
            socials={previewSocials}
            size="sm"
            animated={true}
          />
        </div>
      </div>

      {/* Top links */}
      <div className="card p-5">
        <div className="font-bold text-gray-900 text-sm mb-4">Top Performing Links</div>
        <div className="flex flex-col gap-2">
          {links.filter(l => l.active).map(link => {
            const maxClicks = Math.max(...links.map(l => l.clicks))
            return (
              <div key={link.id} className="flex items-center gap-3">
                <span className="text-lg w-7 flex-shrink-0">{link.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate mb-1">{link.label}</div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full transition-all"
                      style={{ width: `${(link.clicks / maxClicks) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-[0.78rem] font-bold text-gray-500 flex-shrink-0">{link.clicks.toLocaleString()} clicks</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── Link Card (with scheduling, password, embed) ──────────────────────────

function isYouTubeOrSpotify(url) {
  return /youtube\.com|youtu\.be|open\.spotify\.com/.test(url || '')
}

function LinkCard({ link, onUpdate, onRemove, onToggle }) {
  const [showSchedule, setShowSchedule] = useState(!!(link.scheduleStart || link.scheduleEnd))
  const [showPassword, setShowPassword] = useState(!!link.password)
  const canEmbed = isYouTubeOrSpotify(link.url)

  return (
    <div className={`border rounded-2xl p-4 transition-all ${link.active ? 'border-gray-100 bg-white' : 'border-gray-100 bg-gray-50 opacity-60'}`}>
      {/* Row 1: icon + title + controls */}
      <div className="flex items-center gap-2 mb-3">
        <input
          value={link.icon || '🔗'}
          onChange={e => onUpdate('icon', e.target.value)}
          className="w-10 h-10 text-center text-xl border border-gray-200 rounded-xl bg-gray-50 outline-none cursor-pointer flex-shrink-0"
        />
        <input
          value={link.label}
          onChange={e => onUpdate('label', e.target.value)}
          placeholder="Link title"
          className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-400"
        />
        <button
          onClick={onToggle}
          className={`px-3 py-1.5 rounded-full text-[0.72rem] font-bold border-none cursor-pointer transition-colors flex-shrink-0 ${
            link.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
          }`}
        >
          {link.active ? 'ON' : 'OFF'}
        </button>
        <button onClick={onRemove} className="text-gray-300 hover:text-red-400 border-none bg-transparent cursor-pointer text-xl leading-none flex-shrink-0">×</button>
      </div>

      {/* Row 2: URL */}
      <input
        value={link.url}
        onChange={e => onUpdate('url', e.target.value)}
        placeholder="https://yourwebsite.com"
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 outline-none focus:border-indigo-400 mb-2"
      />

      {/* Feature toggles */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setShowSchedule(s => !s)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.7rem] font-bold border-none cursor-pointer transition-colors ${
            showSchedule || link.scheduleStart || link.scheduleEnd
              ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
        >
          ⏰ Schedule
        </button>
        <button
          onClick={() => setShowPassword(s => !s)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.7rem] font-bold border-none cursor-pointer transition-colors ${
            showPassword || link.password
              ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
        >
          🔒 Password
        </button>
        {canEmbed && (
          <button
            onClick={() => onUpdate('embed', !link.embed)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.7rem] font-bold border-none cursor-pointer transition-colors ${
              link.embed ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
          >
            📺 Embed player
          </button>
        )}
        {link.clicks > 0 && (
          <span className="px-2.5 py-1 rounded-full text-[0.7rem] font-bold bg-gray-50 text-gray-400">
            {link.clicks.toLocaleString()} clicks
          </span>
        )}
      </div>

      {/* Schedule panel */}
      {showSchedule && (
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[0.7rem] font-semibold text-gray-500 mb-1">Show from</label>
            <input
              type="datetime-local"
              value={link.scheduleStart || ''}
              onChange={e => onUpdate('scheduleStart', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[0.78rem] text-gray-700 outline-none focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold text-gray-500 mb-1">Hide after</label>
            <input
              type="datetime-local"
              value={link.scheduleEnd || ''}
              onChange={e => onUpdate('scheduleEnd', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[0.78rem] text-gray-700 outline-none focus:border-indigo-400"
            />
          </div>
          {(link.scheduleStart || link.scheduleEnd) && (
            <div className="col-span-2">
              <button
                onClick={() => { onUpdate('scheduleStart', ''); onUpdate('scheduleEnd', '') }}
                className="text-[0.7rem] text-red-400 bg-transparent border-none cursor-pointer hover:underline"
              >
                Clear schedule
              </button>
            </div>
          )}
        </div>
      )}

      {/* Password panel */}
      {showPassword && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <label className="block text-[0.7rem] font-semibold text-gray-500 mb-1">Link password</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={link.password || ''}
              onChange={e => onUpdate('password', e.target.value)}
              placeholder="Set a password to protect this link"
              className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-[0.78rem] text-gray-700 outline-none focus:border-amber-400"
            />
            {link.password && (
              <button
                onClick={() => onUpdate('password', '')}
                className="text-[0.7rem] text-red-400 bg-transparent border-none cursor-pointer hover:underline flex-shrink-0"
              >
                Remove
              </button>
            )}
          </div>
          <p className="text-[0.68rem] text-gray-400 mt-1">Visitors must enter this password before accessing the link.</p>
        </div>
      )}
    </div>
  )
}

// ── Section: Links ────────────────────────────────────────────────────────

function LinksSection({ links, setLinks, socials, setSocials, user }) {
  const limits      = PLAN_LIMITS[user.planId] || PLAN_LIMITS.standard
  const canAddLink  = links.length < limits.customLinks
  const fixedIds    = new Set(limits.fixedSocials)

  const [showSocialPicker, setShowSocialPicker] = useState(false)
  let nextId = links.length + 10

  const addLink = () => {
    if (!canAddLink) return
    setLinks(l => [...l, { id: ++nextId, icon: '🔗', label: '', url: '', clicks: 0, active: true }])
  }
  const updateLink = (id, field, val) => {
    setLinks(l => l.map(x => x.id === id ? { ...x, [field]: val } : x))
  }
  const removeLink = (id) => setLinks(l => l.filter(x => x.id !== id))
  const toggleLink = (id) => setLinks(l => l.map(x => x.id === id ? { ...x, active: !x.active } : x))

  const addSocial = (platform) => {
    if (socials.find(s => s.platformId === platform.id)) return
    setSocials(s => [...s, { platformId: platform.id, value: '' }])
    setShowSocialPicker(false)
  }
  const updateSocial = (platformId, value) => setSocials(s => s.map(x => x.platformId === platformId ? { ...x, value } : x))
  const removeSocial = (platformId) => {
    if (fixedIds.has(platformId)) return
    setSocials(s => s.filter(x => x.platformId !== platformId))
  }

  const previewLinks = links.filter(l => l.active && l.label).map(l => `${l.icon} ${l.label}`)
  const previewSocials = socials.map(s => SOCIAL_PLATFORMS.find(p => p.id === s.platformId)?.icon || '🔗')

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 flex flex-col gap-6">

        {/* Custom links */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-gray-900 text-sm">Custom Links</div>
              <div className="text-[0.72rem] text-gray-400">{links.length}/{limits.customLinks} used</div>
            </div>
            <button
              onClick={addLink}
              disabled={!canAddLink}
              className="text-[0.78rem] font-semibold text-indigo-600 bg-indigo-50 border-none px-3 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              + Add Link
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {links.map(link => (
              <LinkCard
                key={link.id}
                link={link}
                onUpdate={(field, val) => updateLink(link.id, field, val)}
                onRemove={() => removeLink(link.id)}
                onToggle={() => toggleLink(link.id)}
              />
            ))}

            {links.length === 0 && (
              <div className="text-center py-8 border border-dashed border-gray-200 rounded-2xl text-[0.82rem] text-gray-400">
                No links yet. Click "+ Add Link" to get started.
              </div>
            )}
          </div>
        </div>

        {/* Social handles */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-gray-900 text-sm">Social Handles</div>
              <div className="text-[0.72rem] text-gray-400">{socials.length} connected</div>
            </div>
            <button
              onClick={() => setShowSocialPicker(p => !p)}
              className="text-[0.78rem] font-semibold text-indigo-600 bg-indigo-50 border-none px-3 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors"
            >
              + Add Social
            </button>
          </div>

          {showSocialPicker && (
            <div className="border border-gray-100 rounded-2xl p-3 mb-3 bg-gray-50 grid grid-cols-3 gap-2">
              {SOCIAL_PLATFORMS.filter(p => !socials.find(s => s.platformId === p.id)).map(p => (
                <button
                  key={p.id}
                  onClick={() => addSocial(p)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-100 text-left cursor-pointer hover:border-indigo-300 transition-colors text-[0.78rem] font-medium text-gray-700"
                >
                  <span>{p.icon}</span>
                  <span className="truncate">{p.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-2">
            {socials.map(s => {
              const platform = SOCIAL_PLATFORMS.find(p => p.id === s.platformId)
              return (
                <div key={s.platformId} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3">
                  <span className="text-lg flex-shrink-0">{platform?.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.7rem] text-gray-400 font-medium mb-0.5">{platform?.label}</div>
                    <input
                      value={s.value}
                      onChange={e => updateSocial(s.platformId, e.target.value)}
                      placeholder={platform?.placeholder}
                      className="w-full border-none bg-transparent text-sm text-gray-800 outline-none placeholder-gray-300"
                    />
                  </div>
                  <button
                    onClick={() => removeSocial(s.platformId)}
                    className="text-gray-300 hover:text-red-400 border-none bg-transparent cursor-pointer text-xl leading-none"
                  >
                    ×
                  </button>
                </div>
              )
            })}

            {socials.length === 0 && (
              <div className="text-center py-6 border border-dashed border-gray-200 rounded-2xl text-[0.82rem] text-gray-400">
                No social handles yet.
              </div>
            )}
          </div>
        </div>

        <button className="btn-gradient text-white font-bold py-3 rounded-xl border-none cursor-pointer text-sm">
          Save Changes →
        </button>
      </div>

      {/* Preview */}
      <div className="flex flex-col items-center gap-3 sticky top-24">
        <div className="text-[0.72rem] font-semibold text-gray-400 uppercase tracking-wider">Live Preview</div>
        <PhoneMockup
          theme={user.theme}
          name={user.name}
          handle={`@${user.handle}`}
          bio={user.bio}
          links={previewLinks.length > 0 ? previewLinks : ['🔗 Add your first link']}
          socials={previewSocials}
          size="md"
          animated={true}
        />
      </div>
    </div>
  )
}

// ── Section: Analytics ────────────────────────────────────────────────────

const LINK_CLICKS = [
  { platform: 'Instagram', icon: '📸', clicks: 1840, color: '#E1306C' },
  { platform: 'YouTube',   icon: '▶️', clicks: 920,  color: '#FF0000' },
  { platform: 'TikTok',    icon: '♪',  clicks: 640,  color: '#010101' },
  { platform: 'X',         icon: '𝕏',  clicks: 420,  color: '#000000' },
  { platform: 'Spotify',   icon: '🎵', clicks: 280,  color: '#1DB954' },
]

const CUSTOM_LINK_CLICKS = [
  { label: 'My Online Store',  clicks: 1240 },
  { label: 'Free Course',      clicks: 890  },
  { label: 'Join My Community',clicks: 620  },
]

function AnalyticsSection({ user }) {
  const isPro = (PLAN_FEATURES[user?.planId] || PLAN_FEATURES.standard).advancedAnalytics
  const [period, setPeriod] = useState('7d')
  const [stats, setStats] = useState(null)
  const [statsLoading, setStatsLoading] = useState(true)

  useEffect(() => {
    setStatsLoading(true)
    analyticsApi.summary(period)
      .then(setStats)
      .catch(() => {})
      .finally(() => setStatsLoading(false))
  }, [period])

  const dailyViewData  = stats?.daily?.views?.map(r => parseInt(r.count, 10)) ?? []
  const dailyViewLabels = stats?.daily?.views?.map(r => r.day.slice(5)) ?? []

  if (statsLoading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-indigo-500 animate-spin" />
    </div>
  )

  return (
    <div className="flex flex-col gap-6">
      {/* Period picker */}
      <div className="flex gap-2">
        {['7d','30d','90d'].map(p => (
          <button key={p} onClick={() => setPeriod(p)}
            className={`px-3 py-1.5 rounded-lg text-[0.78rem] font-semibold border-none cursor-pointer transition-colors ${
              period === p ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>
            {p === '7d' ? 'Last 7 days' : p === '30d' ? 'Last 30 days' : 'Last 90 days'}
          </button>
        ))}
      </div>

      {/* Always-visible: Views + Clicks */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Total Views"  value={stats?.views ?? 0}  change={0} />
        <StatCard label="Total Clicks" value={stats?.clicks ?? 0} change={0} />
      </div>

      {/* Views chart — always visible */}
      {dailyViewData.length > 0 && (
      <div className="card p-5">
        <div className="font-bold text-gray-900 text-sm mb-1">Page Views — {period}</div>
        <div className="text-[0.72rem] text-gray-400 mb-4">Daily visits to your bio page</div>
        <MiniBarChart data={dailyViewData} labels={dailyViewLabels} />
        <div className="mt-4 flex flex-col gap-2">
          {dailyViewData.map((v, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[0.72rem] text-gray-400 w-12">{dailyViewLabels[i]}</span>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full" style={{ width: `${(v / Math.max(...dailyViewData, 1)) * 100}%` }} />
              </div>
              <span className="text-[0.72rem] font-semibold text-gray-600 w-10 text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Creator Pro advanced analytics */}
      {isPro ? (
        <>
          {/* Top links */}
          {stats?.topLinks?.length > 0 && (
          <div className="card p-5">
            <div className="font-bold text-gray-900 text-sm mb-1">Top Links — {period}</div>
            <div className="text-[0.72rem] text-gray-400 mb-4">Click count per link</div>
            <div className="flex flex-col gap-3">
              {stats.topLinks.map(l => (
                <div key={l.id} className="flex items-center gap-3">
                  <span className="text-[0.82rem] text-gray-700 flex-1 truncate">{l.title || l.url}</span>
                  <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${(parseInt(l.recent_clicks,10) / Math.max(parseInt(stats.topLinks[0].recent_clicks,10),1)) * 100}%` }} />
                  </div>
                  <span className="text-[0.72rem] font-bold text-gray-600 w-10 text-right">{parseInt(l.recent_clicks,10).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-5">
              <div className="font-bold text-gray-900 text-sm mb-4">Device Breakdown</div>
              <div className="flex flex-col gap-3">
                {(stats?.devices ?? []).map(d => {
                  const total = stats.devices.reduce((s, x) => s + parseInt(x.count,10), 0)
                  const pct = total ? Math.round((parseInt(d.count,10) / total) * 100) : 0
                  return (
                    <div key={d.device} className="flex items-center gap-3">
                      <span className="text-[0.82rem] flex-1 font-medium text-gray-700 capitalize">{d.device}</span>
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[0.72rem] font-bold text-gray-500 w-8 text-right">{pct}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="card p-5">
                <div className="font-bold text-gray-900 text-sm mb-3">Top Referrers</div>
                <div className="flex flex-col gap-2">
                  {(stats?.referrers ?? []).map(r => (
                    <div key={r.referrer} className="flex items-center justify-between text-[0.82rem]">
                      <span className="text-gray-700 truncate flex-1">{r.referrer || 'Direct'}</span>
                      <span className="font-bold text-gray-500">{parseInt(r.count,10).toLocaleString()}</span>
                    </div>
                  ))}
                  {!stats?.referrers?.length && <p className="text-gray-400 text-[0.78rem]">No referrer data yet.</p>}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="card p-8 text-center border-2 border-dashed border-indigo-100 bg-indigo-50/40">
          <div className="text-3xl mb-3">📊</div>
          <div className="font-bold text-gray-900 mb-2">Advanced Analytics — Creator Pro</div>
          <p className="text-[0.82rem] text-gray-500 mb-5 max-w-sm mx-auto">
            Upgrade to see which social links get the most clicks (Instagram, YouTube, TikTok…), custom link click counts, visitor locations, device breakdown, and referral sources.
          </p>
          <button
            onClick={() => window.location.href = '/start?planId=creator'}
            className="btn-gradient text-white font-bold px-6 py-2.5 rounded-xl border-none cursor-pointer text-sm"
          >
            Upgrade to Creator Pro →
          </button>
        </div>
      )}
    </div>
  )
}

// ── Section: Email Capture ────────────────────────────────────────────────

const MOCK_SUBSCRIBERS = [
  { email: 'sarah@example.com',   date: '2026-04-25', source: 'Bio page'   },
  { email: 'mike@example.com',    date: '2026-04-24', source: 'Bio page'   },
  { email: 'jane@example.com',    date: '2026-04-22', source: 'Bio page'   },
  { email: 'alex@example.com',    date: '2026-04-20', source: 'Link click' },
  { email: 'tom@example.com',     date: '2026-04-18', source: 'Bio page'   },
]

function EmailCaptureSection({ user }) {
  const features = PLAN_FEATURES[user.planId] || PLAN_FEATURES.standard
  if (!features.emailCapture) return <ProOnlyGate feature="Email Capture" />

  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsApi.emailCaptures()
      .then(setSubscribers)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleExport = () => {
    const csv = ['email,name,source,date']
      .concat(subscribers.map(s => `"${s.email}","${s.name || ''}","${s.source_link || 'direct'}","${s.created_at}"`))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'subscribers.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Total Subscribers" value={subscribers.length} change={0} />
        <StatCard label="This Week" value={subscribers.filter(s => new Date(s.created_at) > new Date(Date.now() - 7*86400000)).length} change={0} />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-gray-900 text-sm">Subscribers</div>
            <div className="text-[0.72rem] text-gray-400">{subscribers.length} total</div>
          </div>
          <button onClick={handleExport}
            className="text-[0.78rem] font-semibold text-indigo-600 bg-indigo-50 border-none px-3 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors">
            Export CSV
          </button>
        </div>
        {loading ? (
          <div className="flex justify-center py-8"><div className="w-6 h-6 rounded-full border-2 border-gray-300 border-t-indigo-500 animate-spin" /></div>
        ) : subscribers.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No subscribers yet. Add an email capture block to your profile.</p>
        ) : (
          <div className="flex flex-col">
            {subscribers.map((s, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">
                    {s.email[0].toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-800">{s.email}</span>
                </div>
                <div className="text-right">
                  <div className="text-[0.72rem] text-gray-400">{new Date(s.created_at).toLocaleDateString()}</div>
                  <div className="text-[0.65rem] text-gray-300">{s.source_link || 'direct'}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Section: Appointments ─────────────────────────────────────────────────

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DURATION_OPTIONS = [15, 30, 45, 60, 90, 120]

function loadServices(handle) {
  try { return JSON.parse(localStorage.getItem(`apt_services_${handle}`) || 'null') } catch { return null }
}
function saveServices(handle, services) {
  localStorage.setItem(`apt_services_${handle}`, JSON.stringify(services))
}
function loadBookings(handle) {
  try { return JSON.parse(localStorage.getItem(`bookings_${handle}`) || '[]') } catch { return [] }
}

const DEFAULT_SERVICES = [
  { id: 's1', name: '30-min Discovery Call', duration: 30, price: 0,   desc: 'A quick intro call to learn more about each other.', days: [1,2,3,4,5], startTime: '09:00', endTime: '17:00', gap: 15 },
  { id: 's2', name: '1-Hour Consulting',     duration: 60, price: 150, desc: 'Deep-dive session to tackle your biggest challenges.', days: [1,2,3,4,5], startTime: '10:00', endTime: '16:00', gap: 30 },
]

function AddServiceModal({ onClose, onSave, editing }) {
  const [form, setForm] = useState(editing || {
    name: '', duration: 30, price: 0, desc: '',
    days: [1,2,3,4,5], startTime: '09:00', endTime: '17:00', gap: 15,
  })

  const toggleDay = (d) =>
    setForm(f => ({ ...f, days: f.days.includes(d) ? f.days.filter(x => x !== d) : [...f.days, d].sort() }))

  const handle = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const valid = form.name.trim() && form.days.length > 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="font-black text-gray-900 text-lg mb-5">{editing ? 'Edit Service' : 'Add Service Type'}</div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Service Name</label>
            <input value={form.name} onChange={handle('name')} className="input" placeholder="e.g. 30-min Discovery Call" />
          </div>
          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Description</label>
            <textarea value={form.desc} onChange={handle('desc')} rows={2} className="input resize-none" placeholder="Brief description shown to visitors" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Duration</label>
              <select value={form.duration} onChange={handle('duration')} className="input">
                {DURATION_OPTIONS.map(d => <option key={d} value={d}>{d} min</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Price (USD)</label>
              <input type="number" min="0" value={form.price} onChange={handle('price')} className="input" placeholder="0 = free" />
            </div>
          </div>

          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-2">Available Days</label>
            <div className="flex gap-2 flex-wrap">
              {DAYS_OF_WEEK.map((day, i) => (
                <button
                  key={i} type="button"
                  onClick={() => toggleDay(i)}
                  className={`px-3 py-1.5 rounded-full text-[0.75rem] font-bold border-none cursor-pointer transition-all ${
                    form.days.includes(i) ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Start Time</label>
              <input type="time" value={form.startTime} onChange={handle('startTime')} className="input" />
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">End Time</label>
              <input type="time" value={form.endTime} onChange={handle('endTime')} className="input" />
            </div>
          </div>

          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Buffer between slots</label>
            <select value={form.gap} onChange={handle('gap')} className="input">
              {[0,10,15,30].map(g => <option key={g} value={g}>{g === 0 ? 'No buffer' : `${g} min`}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-500 cursor-pointer bg-white hover:border-gray-400 transition-colors">
            Cancel
          </button>
          <button
            disabled={!valid}
            onClick={() => valid && onSave({ ...form, id: editing?.id || `s${Date.now()}`, price: Number(form.price), duration: Number(form.duration), gap: Number(form.gap) })}
            className="flex-1 btn-gradient text-white font-bold py-3 rounded-xl border-none cursor-pointer text-sm disabled:opacity-50"
          >
            {editing ? 'Save Changes' : 'Add Service'} →
          </button>
        </div>
      </div>
    </div>
  )
}

function AppointmentsSection({ user }) {
  const features = PLAN_FEATURES[user.planId] || PLAN_FEATURES.standard
  if (!features.appointmentBooking) return <ProOnlyGate feature="Appointment Booking" />

  const handle = user.handle
  const [services, setServices] = useState(() => loadServices(handle) || DEFAULT_SERVICES)
  const [bookings]              = useState(() => loadBookings(handle))
  const [bookingEnabled, setBookingEnabled] = useState(true)
  const [showAddModal, setShowAddModal]     = useState(false)
  const [editingService, setEditingService] = useState(null)

  const saveAndSet = (updated) => { saveServices(handle, updated); setServices(updated) }

  const handleSaveService = (svc) => {
    const idx = services.findIndex(s => s.id === svc.id)
    const updated = idx >= 0 ? services.map(s => s.id === svc.id ? svc : s) : [...services, svc]
    saveAndSet(updated)
    setShowAddModal(false)
    setEditingService(null)
  }

  const handleDelete = (id) => saveAndSet(services.filter(s => s.id !== id))

  const upcoming = bookings.filter(b => b.status !== 'cancelled').slice(0, 5)
  const pending  = bookings.filter(b => b.status === 'pending').length

  const bookingUrl = `${window.location.origin}/book/${handle}`

  return (
    <div className="flex flex-col gap-6">
      {(showAddModal || editingService) && (
        <AddServiceModal
          editing={editingService}
          onClose={() => { setShowAddModal(false); setEditingService(null) }}
          onSave={handleSaveService}
        />
      )}

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="This Month"  value={bookings.length || 12} change={+33} />
        <StatCard label="Pending"     value={pending || 2}          change={0}   />
        <StatCard label="Revenue"     value={`$${services.reduce((a,s) => a + (s.price||0), 0) * 3 || 1350}`} change={+22} />
      </div>

      {/* Booking widget toggle + public link */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-gray-900 text-sm">Booking Widget</div>
            <div className="text-[0.72rem] text-gray-400">Show on your bio page</div>
          </div>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setBookingEnabled(e => !e)}>
            <span className="text-[0.78rem] text-gray-500">{bookingEnabled ? 'Active' : 'Off'}</span>
            <div className={`w-10 h-5 rounded-full relative transition-colors ${bookingEnabled ? 'bg-green-500' : 'bg-gray-200'}`}>
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${bookingEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
          <span className="text-[0.75rem] text-gray-500 truncate">{bookingUrl}</span>
          <button
            onClick={() => { navigator.clipboard.writeText(bookingUrl) }}
            className="text-[0.72rem] font-bold text-indigo-600 bg-transparent border-none cursor-pointer flex-shrink-0 hover:underline"
          >
            Copy link
          </button>
        </div>
      </div>

      {/* Services */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-bold text-gray-900 text-sm">Service Types</div>
            <div className="text-[0.72rem] text-gray-400">What visitors can book with you</div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {services.map(s => (
            <div key={s.id} className="bg-gray-50 rounded-2xl px-4 py-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="text-sm font-bold text-gray-900">{s.name}</div>
                  <div className="text-[0.7rem] text-gray-400 mt-0.5">{s.duration} min · {s.price === 0 ? 'Free' : `$${s.price}`} · {s.days.map(d => DAYS_OF_WEEK[d]).join(', ')}</div>
                  <div className="text-[0.7rem] text-gray-400">{s.startTime} – {s.endTime}{s.gap > 0 ? ` · ${s.gap}min buffer` : ''}</div>
                  {s.desc && <div className="text-[0.7rem] text-gray-500 mt-1 italic">{s.desc}</div>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => setEditingService(s)} className="text-[0.68rem] text-indigo-600 border-none bg-transparent cursor-pointer hover:underline">Edit</button>
                  <button onClick={() => handleDelete(s.id)} className="text-[0.68rem] text-red-400 border-none bg-transparent cursor-pointer hover:underline">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 w-full text-[0.8rem] font-semibold text-indigo-600 bg-indigo-50 border-none py-2.5 rounded-xl cursor-pointer hover:bg-indigo-100 transition-colors"
        >
          + Add Service Type
        </button>
      </div>

      {/* Upcoming bookings */}
      <div className="card p-5">
        <div className="font-bold text-gray-900 text-sm mb-4">Upcoming Appointments</div>
        {upcoming.length === 0 ? (
          <div className="text-center py-8 text-[0.82rem] text-gray-400 border border-dashed border-gray-200 rounded-2xl">
            No bookings yet — share your booking link to get started.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {upcoming.map((apt, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-sm font-bold">
                    {apt.visitorName?.charAt(0) || '?'}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">{apt.visitorName}</div>
                    <div className="text-[0.72rem] text-gray-400">{apt.date} · {apt.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] text-gray-400">{apt.serviceName}</span>
                  <span className={`text-[0.65rem] font-bold px-2 py-0.5 rounded-full ${apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Section: Profile ──────────────────────────────────────────────────────

function ProfileSection({ user, setUser }) {
  const [form, setForm] = useState({
    name:   user.name,
    handle: user.handle,
    bio:    user.bio,
    email:  user.email,
  })
  const [saved, setSaved] = useState(false)
  const [activeTheme, setActiveTheme] = useState(user.theme?.id || THEMES[0].id)

  const handleSave = () => {
    setUser(u => ({ ...u, ...form, theme: THEMES.find(t => t.id === activeTheme) || u.theme }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const categories = [...new Set(THEMES.map(t => t.category))]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 flex flex-col gap-6">

        {/* Basic info */}
        <div className="card p-5">
          <div className="font-bold text-gray-900 text-sm mb-4">Profile Info</div>
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-[0.8rem] font-semibold text-gray-600 mb-1.5">Display Name</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="input"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-[0.8rem] font-semibold text-gray-600 mb-1.5">Handle</label>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
                <span className="px-3 py-3 text-sm text-gray-400 bg-gray-50 border-r border-gray-200 font-medium">biolinks/</span>
                <input
                  value={form.handle}
                  onChange={e => setForm(f => ({ ...f, handle: e.target.value.replace(/\s/g, '').toLowerCase() }))}
                  className="flex-1 px-3 py-3 text-sm text-gray-900 outline-none bg-white"
                  placeholder="yourhandle"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.8rem] font-semibold text-gray-600 mb-1.5">Bio</label>
              <textarea
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                rows={2}
                className="input resize-none"
                placeholder="A short bio for your profile"
              />
            </div>
            <div>
              <label className="block text-[0.8rem] font-semibold text-gray-600 mb-1.5">Email</label>
              <input
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                type="email"
                className="input"
              />
            </div>
          </div>
        </div>

        {/* Theme picker */}
        <div className="card p-5">
          <div className="font-bold text-gray-900 text-sm mb-4">Page Theme</div>
          <div className="flex flex-col gap-4">
            {categories.slice(0, 4).map(cat => (
              <div key={cat}>
                <div className="text-[0.7rem] font-bold text-gray-400 uppercase tracking-wider mb-2 capitalize">{cat}</div>
                <div className="flex flex-wrap gap-2">
                  {THEMES.filter(t => t.category === cat).map(theme => (
                    <button
                      key={theme.id}
                      onClick={() => setActiveTheme(theme.id)}
                      title={theme.name}
                      className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                        activeTheme === theme.id ? 'border-indigo-500 scale-110' : 'border-transparent'
                      }`}
                      style={{ background: theme.bg.includes('gradient') || theme.bg === 'animated' ? '#888' : theme.bg }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`font-bold py-3 rounded-xl border-none cursor-pointer text-sm transition-all ${
            saved ? 'bg-green-500 text-white' : 'btn-gradient text-white'
          }`}
        >
          {saved ? '✓ Saved!' : 'Save Profile →'}
        </button>
      </div>

      {/* Preview */}
      <div className="flex flex-col items-center gap-3 sticky top-24">
        <div className="text-[0.72rem] font-semibold text-gray-400 uppercase tracking-wider">Live Preview</div>
        <PhoneMockup
          theme={THEMES.find(t => t.id === activeTheme) || user.theme}
          name={form.name || 'Your Name'}
          handle={`@${form.handle || 'yourhandle'}`}
          bio={form.bio || 'Your bio here'}
          links={['🛍️ My Store', '📚 Free Course', '💬 Community']}
          socials={['📸', '▶️', '♪', '𝕏']}
          size="md"
          animated={true}
        />
        <div className="text-[0.7rem] text-gray-400 text-center">
          {APP.urlPrefix}{form.handle || 'yourhandle'}
        </div>
      </div>
    </div>
  )
}

// ── Section: Settings ─────────────────────────────────────────────────────

function SettingsSection({ user }) {
  const plan = PLANS[user.planId] || PLANS.standard
  const price = user.yearly ? plan.yearlyPrice : plan.price

  return (
    <div className="flex flex-col gap-6 max-w-2xl">

      {/* Current plan */}
      <div className="card p-5">
        <div className="font-bold text-gray-900 text-sm mb-4">Your Plan</div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-black text-gray-900 text-lg">{APP.name} {plan.name}</div>
            <div className="text-[0.78rem] text-green-600 font-semibold mb-1">Active — Trial ends in 5 days</div>
            <div className="text-[0.78rem] text-gray-400">
              ${price}/mo {user.yearly ? '(billed yearly)' : '(billed monthly)'} after trial
            </div>
          </div>
          <button className="btn-gradient text-white font-bold px-5 py-2.5 rounded-xl border-none cursor-pointer text-[0.8rem] flex-shrink-0">
            Manage Plan
          </button>
        </div>
        <div className="border-t border-gray-100 mt-4 pt-4 grid grid-cols-2 gap-2">
          {plan.features.slice(0, 6).map(f => (
            <div key={f} className="flex items-center gap-2 text-[0.78rem] text-gray-600">
              <span className="text-green-500 font-bold">✓</span>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="card p-5 border-red-100">
        <div className="font-bold text-red-500 text-sm mb-4">Danger Zone</div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-800">Cancel Subscription</div>
              <div className="text-[0.75rem] text-gray-400">Cancel at end of billing period</div>
            </div>
            <button className="px-4 py-2 rounded-xl text-[0.8rem] font-bold border border-red-200 text-red-500 bg-red-50 cursor-pointer hover:bg-red-100 transition-colors">
              Cancel
            </button>
          </div>
          <div className="h-px bg-gray-100" />
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-800">Delete Account</div>
              <div className="text-[0.75rem] text-gray-400">Permanently remove all data</div>
            </div>
            <button className="px-4 py-2 rounded-xl text-[0.8rem] font-bold border border-red-200 text-red-500 bg-red-50 cursor-pointer hover:bg-red-100 transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main Dashboard ────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [links, setLinks] = useState([])
  const [socials, setSocials] = useState([])
  const [loading, setLoading] = useState(true)

  const loadDashboard = useCallback(async () => {
    if (!authApi.isLoggedIn()) { navigate('/auth/login'); return }
    try {
      const [meRes, profileRes] = await Promise.all([
        authApi.me(),
        profilesApi.getMe().catch(() => null),
      ])
      const u = meRes.user
      if (profileRes) {
        setUser({
          name:    profileRes.display_name || u.email,
          handle:  profileRes.handle,
          bio:     profileRes.bio || '',
          email:   u.email,
          planId:  u.plan,
          theme:   profileRes.theme || THEMES[0],
          avatar:  profileRes.avatar_url,
          is_admin: u.is_admin,
          is_published: profileRes.is_published,
        })
        setLinks(profileRes.links || [])
      } else {
        // Profile not yet set up
        navigate('/start')
        return
      }
    } catch {
      authApi.clearToken()
      navigate('/auth/login')
    } finally {
      setLoading(false)
    }
  }, [navigate])

  useEffect(() => { loadDashboard() }, [loadDashboard])

  const handleLogout = () => {
    authApi.clearToken()
    navigate('/')
  }

  if (loading || !user) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-indigo-500 animate-spin" />
    </div>
  )

  const isAdmin = user.is_admin

  const SECTION_TITLES = {
    overview:     'Overview',
    links:        'My Links',
    analytics:    'Analytics',
    emailcapture: 'Email Capture',
    appointments: 'Appointments',
    profile:      'Profile',
    settings:     'Settings',
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-56 bg-white border-r border-gray-100 flex flex-col
        transition-transform duration-300 md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-gray-100">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-transparent border-none cursor-pointer"
          >
            <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center text-white font-black text-[0.6rem]">BL</div>
            <span className="font-bold text-gray-900">{APP.name}</span>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[0.85rem] font-semibold text-left border-none cursor-pointer transition-colors ${
                activeTab === item.id
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="w-5 text-center">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.proOnly && <span className="text-[0.55rem] font-black text-amber-500">PRO</span>}
            </button>
          ))}

          {isAdmin && (
            <button
              onClick={() => navigate('/admin')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[0.85rem] font-semibold text-left border-none cursor-pointer transition-colors mt-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
            >
              <span className="w-5 text-center">🔐</span>
              <span className="flex-1">Admin Panel</span>
            </button>
          )}
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[0.8rem] font-bold text-gray-900 truncate">{user.name}</div>
              <div className="text-[0.7rem] text-gray-400 truncate">{APP.urlPrefix}{user.handle}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 md:ml-56 flex flex-col min-h-screen">

        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white cursor-pointer text-gray-600"
            >
              ☰
            </button>
            <h1 className="font-black text-gray-900 text-lg">{SECTION_TITLES[activeTab]}</h1>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={() => navigate('/admin')}
                className="hidden sm:inline-flex items-center gap-1 text-[0.72rem] font-bold px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-full cursor-pointer border-none hover:bg-indigo-200 transition-colors"
              >
                🔐 Admin
              </button>
            )}
            <span className="hidden sm:inline text-[0.72rem] font-bold px-2.5 py-1 bg-green-100 text-green-700 rounded-full">
              Trial — 5 days left
            </span>
            <button
              onClick={handleLogout}
              className="text-[0.78rem] font-semibold text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-100 border-none bg-transparent cursor-pointer"
            >
              Log out
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 px-5 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'overview'      && <OverviewSection      user={user} links={links} socials={socials} />}
              {activeTab === 'links'         && <LinksSection         links={links} setLinks={setLinks} socials={socials} setSocials={setSocials} user={user} />}
              {activeTab === 'analytics'     && <AnalyticsSection user={user} />}
              {activeTab === 'emailcapture'  && <EmailCaptureSection  user={user} />}
              {activeTab === 'appointments'  && <AppointmentsSection  user={user} />}
              {activeTab === 'profile'       && <ProfileSection       user={user} setUser={setUser} />}
              {activeTab === 'settings'      && <SettingsSection      user={user} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
