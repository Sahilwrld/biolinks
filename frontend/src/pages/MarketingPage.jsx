import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Nav      from '../components/nav/Nav'
import Footer   from '../components/footer/Footer'
import PhoneMockup from '../components/ui/PhoneMockup'
import { THEMES, THEME_CATEGORIES } from '../data/themes'
import { PLANS, POLICY, APP }       from '../data/config'

// ── Scroll-reveal hook ──────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

// ── Section wrapper with reveal ─────────────────────────────────────────────
function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// ── Pill label ──────────────────────────────────────────────────────────────
function PillLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-gray-200 text-gray-500 bg-white mb-4">
      {children}
    </div>
  )
}

// ── FAQ item ────────────────────────────────────────────────────────────────
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full flex items-center justify-between py-5 text-left text-[0.9rem] font-medium text-gray-900 bg-transparent border-none cursor-pointer"
        onClick={() => setOpen(o => !o)}
      >
        {q}
        <span className={`text-gray-400 text-xs transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-64 pb-5' : 'max-h-0'}`}
      >
        <p className="text-[0.85rem] text-gray-500 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

// ── Theme card for showcase ─────────────────────────────────────────────────
function ThemeCard({ theme, onClick }) {
  return (
    <div
      className="flex-shrink-0 cursor-pointer group"
      style={{ width: 160 }}
      onClick={() => onClick(theme)}
    >
      <div
        className="relative rounded-3xl overflow-hidden border-2 border-transparent group-hover:border-indigo-400 transition-all duration-300"
        style={{
          width: 160, height: 300,
          background: theme.bg,
          boxShadow: '0 16px 48px rgba(0,0,0,0.15)',
          transform: 'translateY(0)',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 28px 64px rgba(0,0,0,0.25)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.15)' }}
      >
        {/* Notch */}
        <div style={{ position:'absolute', top:10, left:'50%', transform:'translateX(-50%)', width:60, height:14, background:'rgba(0,0,0,0.5)', borderRadius:10, zIndex:5 }} />

        {/* Mini profile content */}
        <div style={{ padding:'32px 12px 16px', display:'flex', flexDirection:'column', alignItems:'center', height:'100%' }}>
          <div style={{ width:44, height:44, borderRadius:'50%', background:'rgba(255,255,255,0.15)', border:`2px solid ${theme.accent}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', marginBottom:8 }}>👤</div>
          <div style={{ color: theme.text, fontWeight:700, fontSize:'0.72rem', marginBottom:2, textAlign:'center' }}>Your Name</div>
          <div style={{ color: theme.accent, fontSize:'0.6rem', marginBottom:8 }}>@handle</div>
          <div style={{ display:'flex', flexDirection:'column', gap:5, width:'100%' }}>
            {['🔗 Main Link','📱 Follow Me','⭐ Featured'].map((l,i)=>(
              <div key={i} style={{ background: theme.buttonBg, color: theme.buttonText, fontSize:'0.55rem', fontWeight:600, padding:'6px', borderRadius: theme.buttonRadius, textAlign:'center' }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-[0.78rem] font-700 text-gray-800">{theme.name}</div>
        <div className="text-[0.65rem] text-gray-400 capitalize">{theme.category}</div>
      </div>
    </div>
  )
}

// ── Pricing Card ────────────────────────────────────────────────────────────
function PricingCard({ plan, yearly, onSelect }) {
  const price = yearly ? plan.yearlyPrice : plan.price
  return (
    <div
      className={`relative flex flex-col rounded-3xl p-8 border-2 transition-all duration-200 ${
        plan.badge
          ? 'border-pink-400 bg-gradient-to-br from-white to-pink-50 shadow-xl shadow-pink-100'
          : 'border-gray-100 bg-white shadow-sm hover:shadow-md'
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full">
          {plan.badge}
        </div>
      )}

      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{plan.name}</div>
      <div className="text-[2.6rem] font-black tracking-tight text-gray-900 leading-none mb-1">
        ${price}<span className="text-lg font-normal text-gray-400">/mo</span>
      </div>
      <div className="text-sm text-gray-400 mb-1 font-medium">Free for {plan.trialDays} days, then ${price}/mo</div>
      <div className="text-xs text-green-600 font-semibold mb-6">✓ 7-day cashback guarantee</div>

      <div className="italic text-sm text-gray-500 mb-5">{plan.tagline}</div>

      <div className="border-t border-gray-100 pt-5 mb-6 flex flex-col gap-3">
        {plan.features.map((f, i) => (
          <div key={i} className="flex items-start gap-2.5 text-[0.82rem] text-gray-600">
            <span className="text-green-500 text-sm flex-shrink-0 mt-0.5">✓</span>
            {f}
          </div>
        ))}
        {plan.notIncluded.map((f, i) => (
          <div key={i} className="flex items-start gap-2.5 text-[0.82rem] text-gray-300 line-through">
            <span className="text-gray-200 text-sm flex-shrink-0 mt-0.5">–</span>
            {f}
          </div>
        ))}
      </div>

      <button
        onClick={() => onSelect(plan)}
        className={`w-full py-3.5 rounded-xl font-bold text-sm border-none cursor-pointer transition-all ${
          plan.badge
            ? 'btn-gradient text-white'
            : 'bg-gray-900 text-white hover:bg-gray-700'
        }`}
      >
        Start {plan.trialDays}-Day Free Trial →
      </button>
    </div>
  )
}

// ── Theme Preview Modal ─────────────────────────────────────────────────────
function ThemePreviewModal({ theme, onClose, onCTA }) {
  if (!theme) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="bg-white rounded-3xl p-8 w-full max-w-xs shadow-2xl flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        {/* Phone-style preview */}
        <div
          className="rounded-2xl overflow-hidden border border-gray-100 mb-5 flex flex-col items-center justify-start"
          style={{
            width: 160, height: 280,
            background: theme.bg,
            backgroundSize: theme.bgAnim ? '300% 300%' : undefined,
            fontFamily: theme.font,
            position: 'relative',
          }}
        >
          {/* Notch */}
          <div style={{ position:'absolute', top:8, left:'50%', transform:'translateX(-50%)', width:50, height:12, background:'rgba(0,0,0,0.45)', borderRadius:8, zIndex:5 }} />
          <div style={{ paddingTop:30, display:'flex', flexDirection:'column', alignItems:'center', width:'100%', padding:'30px 12px 12px' }}>
            <div style={{ width:44, height:44, borderRadius:'50%', background:'rgba(255,255,255,0.15)', border:`2px solid ${theme.accent}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', marginBottom:8 }}>👤</div>
            <div style={{ color:theme.text, fontWeight:700, fontSize:'0.72rem', marginBottom:2 }}>Your Name</div>
            <div style={{ color:theme.accent, fontSize:'0.6rem', marginBottom:10 }}>@handle</div>
            <div style={{ display:'flex', flexDirection:'column', gap:5, width:'100%' }}>
              {['🔗 Main Link','📱 Follow Me','⭐ Featured'].map((l,i) => (
                <div key={i} style={{ background:theme.buttonBg, color:theme.buttonText, fontSize:'0.55rem', fontWeight:600, padding:'6px', borderRadius:theme.buttonRadius, textAlign:'center' }}>{l}</div>
              ))}
            </div>
          </div>
        </div>

        <h3 className="text-lg font-black text-gray-900 mb-0.5">{theme.name}</h3>
        <p className="text-[0.75rem] text-gray-400 capitalize mb-6">{theme.category} theme{theme.premium ? ' · 💎 Premium' : ''}</p>

        <button
          onClick={() => onCTA(theme)}
          className="w-full btn-gradient text-white font-bold py-3.5 rounded-2xl border-none cursor-pointer text-sm mb-3"
        >
          Get Started with this Theme →
        </button>
        <button
          onClick={onClose}
          className="text-[0.8rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-600"
        >
          Maybe later
        </button>
      </motion.div>
    </div>
  )
}

// ── Main Marketing Page ─────────────────────────────────────────────────────
export default function MarketingPage() {
  const navigate = useNavigate()
  const [heroInput, setHeroInput] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [yearly, setYearly] = useState(true)
  const [heroPhoneIdx, setHeroPhoneIdx] = useState(0)
  const [previewTheme, setPreviewTheme] = useState(null)

  // Cycle hero phone through themes
  const heroThemes = THEMES.filter(t => ['neon-beats','clinic-blue','creator-dark','ocean-blue','aurora','hearts-blush','dark-knight','coastal-sky','gotham-rain','sakura-bloom','passport-tan','midnight-moon'].includes(t.id))
  useEffect(() => {
    const id = setInterval(() => setHeroPhoneIdx(i => (i + 1) % heroThemes.length), 3500)
    return () => clearInterval(id)
  }, [])

  const filteredThemes = activeCategory === 'all'
    ? THEMES
    : THEMES.filter(t => t.category === activeCategory)

  const handleClaim = () => {
    const val = heroInput.trim()
    if (!val) return
    navigate(`/start?name=${encodeURIComponent(val)}`)
  }

  const handleThemeSelect = (theme) => {
    setPreviewTheme(theme)
  }

  const handleThemeCTA = (theme) => {
    const userEmail = sessionStorage.getItem('user_email')
    if (!userEmail) {
      sessionStorage.setItem('pending_theme_id', theme.id)
      navigate('/auth/signup')
    } else {
      navigate(`/start?themeId=${theme.id}`)
    }
    setPreviewTheme(null)
  }

  const handlePlanSelect = (plan) => {
    navigate(`/start?planId=${plan.id}`)
  }

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence>
        {previewTheme && (
          <ThemePreviewModal
            theme={previewTheme}
            onClose={() => setPreviewTheme(null)}
            onCTA={handleThemeCTA}
          />
        )}
      </AnimatePresence>
      <Nav />

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="pt-[60px] min-h-screen flex items-center px-5">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="pill mb-5">
              ⚡ For professionals · Next-level features
            </div>
            <h1 className="text-[clamp(2.4rem,5vw,3.8rem)] font-black leading-[1.08] tracking-tight text-gray-900 mb-5 text-balance">
              Your link-in-bio,<br />
              <span className="gradient-text">built for your</span><br />
              profession.
            </h1>
            <p className="text-[1rem] text-gray-500 leading-[1.75] max-w-[440px] mb-8">
              Join 500K+ creators, doctors, coaches, and businesses. Choose your profession, pick from 50+ premium themes, and go live in 60 seconds. Free for 7 days.
            </p>

            {/* Input */}
            <div className="flex gap-2 max-w-[440px] bg-gray-50 border border-gray-200 rounded-full p-1.5 pl-5 items-center mb-4">
              <input
                value={heroInput}
                onChange={e => setHeroInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleClaim()}
                placeholder="biolinks.io/yourname"
                className="flex-1 border-none bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
              />
              <button
                onClick={handleClaim}
                className="btn-gradient text-white text-[0.85rem] font-bold px-5 py-2.5 rounded-full border-none cursor-pointer flex-shrink-0"
              >
                Start Free →
              </button>
            </div>
            <p className="text-[0.78rem] text-gray-400">
              Free for 7 days · No credit card required · Cancel anytime
            </p>
          </motion.div>

          {/* Right – animated phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center items-end relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-radial from-pink-200/40 via-purple-200/20 to-transparent rounded-full blur-3xl" />
            <div
              className="animate-float relative"
              style={{ filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.2))' }}
            >
              <PhoneMockup
                theme={heroThemes[heroPhoneIdx]}
                size="lg"
                animated={true}
                showIcons={true}
                name="Your Name"
                handle={`@${heroThemes[heroPhoneIdx]?.category || 'you'}`}
                bio={heroThemes[heroPhoneIdx]?.name || 'Professional'}
                links={['🔗 My Main Link', '📱 Follow Me', '⭐ Featured', '💬 Contact']}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CREATOR STRIP ─────────────────────────────────────────────── */}
      <RevealSection>
        <div className="border-y border-gray-100 py-10 px-5">
          <p className="text-center text-[0.9rem] font-semibold text-gray-400 mb-6">
            Loved by top creators worldwide
          </p>
          <div className="flex gap-5 justify-center flex-wrap">
            {[
              { emoji:'🎬', name:'Alex Turner', role:'230K YouTube' },
              { emoji:'🎵', name:'Luna Ray', role:'180K Spotify' },
              { emoji:'✈️', name:'Jade Kim', role:'420K Instagram' },
              { emoji:'🩺', name:'Dr. Priya S.', role:'Cardiologist' },
              { emoji:'💪', name:'Marcus J.', role:'310K Fitness' },
              { emoji:'📸', name:'Sofia L.', role:'95K Photography' },
              { emoji:'🎮', name:'NightCore', role:'1.2M Twitch' },
              { emoji:'👗', name:'Ellie Mode', role:'780K Fashion' },
            ].map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                  {c.emoji}
                </div>
                <div className="text-[0.72rem] font-bold text-gray-700">{c.name}</div>
                <div className="text-[0.62rem] text-gray-400">{c.role}</div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── THEME SHOWCASE ────────────────────────────────────────────── */}
      <RevealSection className="py-20" id="themes">
        <div className="text-center px-5 mb-8">
          <PillLabel>🎨 Customise your page</PillLabel>
          <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900 mb-3">
            50+ themes. Every profession.<br />All free for 7 days.
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-[0.95rem]">
            Professionally designed themes with live animated backgrounds and profession icon patterns.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap justify-center px-5 mb-6">
          {THEME_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-[0.8rem] font-medium border transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Horizontal scroll */}
        <div className="overflow-x-auto no-scrollbar px-5">
          <div className="flex gap-5 pb-4" style={{ width: 'max-content' }}>
            {filteredThemes.map(theme => (
              <ThemeCard key={theme.id} theme={theme} onClick={handleThemeSelect} />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/start')}
            className="btn-gradient text-white font-bold px-8 py-3.5 rounded-full border-none cursor-pointer text-sm"
          >
            Browse all themes & start free →
          </button>
        </div>
      </RevealSection>

      {/* ── PROFESSIONS ───────────────────────────────────────────────── */}
      <RevealSection className="py-20 bg-gray-50 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <PillLabel>🎯 Built for your world</PillLabel>
            <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900 mb-3">
              Pick your profession.<br />Get the perfect page.
            </h2>
            <p className="text-gray-500 max-w-md mx-auto text-[0.95rem]">
              One click gives you a purpose-built page — the exact blocks, links, and layouts your audience expects.
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {[
              { emoji:'🎬', name:'YouTube Creator', sub:'Video grid · Subscribe' },
              { emoji:'🎵', name:'Music Artist', sub:'Music player · Tours' },
              { emoji:'✈️', name:'Travel Blogger', sub:'Map · Destinations' },
              { emoji:'📚', name:'Educator', sub:'Notes · Course links' },
              { emoji:'🩺', name:'Doctor', sub:'Booking · Credentials' },
              { emoji:'💪', name:'Fitness Coach', sub:'Programs · Plans' },
              { emoji:'🍕', name:'Chef / Food', sub:'Recipes · Menus' },
              { emoji:'📸', name:'Photographer', sub:'Portfolio · Booking' },
              { emoji:'👗', name:'Fashion', sub:'Lookbook · Shop' },
              { emoji:'🎮', name:'Gamer', sub:'Stream · Discord' },
              { emoji:'💼', name:'Business', sub:'CTA · Team links' },
              { emoji:'🎨', name:'Artist', sub:'Portfolio · Commissions' },
            ].map((p, i) => (
              <button
                key={i}
                onClick={() => navigate('/start')}
                className="bg-white border border-gray-100 rounded-2xl p-4 text-center cursor-pointer hover:border-indigo-300 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className="text-2xl mb-2">{p.emoji}</div>
                <div className="text-[0.75rem] font-bold text-gray-800 mb-1 leading-tight">{p.name}</div>
                <div className="text-[0.62rem] text-gray-400 leading-tight">{p.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── FEATURES ──────────────────────────────────────────────────── */}
      <RevealSection className="py-20 px-5" id="features">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <PillLabel>⚡ Features</PillLabel>
            <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900 mb-3">
              Next-level features.<br />Unmatched value.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon:'🎨', title:'50+ Live Animated Themes', badge:'Free',
                desc:'Every theme features smooth animated gradients, parallax icon patterns, and Apple-quality transitions. All 50+ themes available on every plan.',
                bg:'from-violet-50 to-indigo-50',
              },
              {
                icon:'📊', title:'Real-Time Analytics', badge:'Creator Pro',
                desc:'Views and clicks tracked free on all plans. Creator Pro unlocks link-by-link click breakdown (Instagram, YouTube, etc.), visitor locations, device breakdown, heatmaps, and A/B link testing.',
                bg:'from-green-50 to-emerald-50',
                proOnly: true,
              },
              {
                icon:'🌐', title:'Custom Domain', badge:'All Plans',
                desc:'Connect yourdomain.com instead of biolinks.io/you. Professional, memorable, and completely yours.',
                bg:'from-blue-50 to-sky-50',
              },
              {
                icon:'📅', title:'Appointment Booking', badge:'Creator Pro',
                desc:'Built-in booking widget synced to Google Calendar or Calendly. Perfect for doctors, coaches, and consultants.',
                bg:'from-orange-50 to-amber-50',
                proOnly: true,
              },
              {
                icon:'🎬', title:'Creator Custom Section', badge:'Creator Pro',
                desc:'Feature a YouTube or TikTok video, showcase a product, and add a styled About Me. Exclusive to Creator Pro.',
                bg:'from-pink-50 to-rose-50',
                proOnly: true,
              },
              {
                icon:'✉️', title:'Email Capture', badge:'Creator Pro',
                desc:'Grow your list with a built-in email signup block. Connects to Mailchimp, ConvertKit, and more.',
                bg:'from-teal-50 to-cyan-50',
                proOnly: true,
              },
            ].map((f, i) => (
              <div key={i} className={`relative bg-gradient-to-br ${f.bg} rounded-3xl p-7 border border-white`}>
                {f.proOnly && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-[0.65rem] font-bold px-2.5 py-1 rounded-full">
                    Creator Pro
                  </div>
                )}
                <div className="text-3xl mb-4">{f.icon}</div>
                <div className="font-bold text-gray-900 text-[1rem] mb-2">{f.title}</div>
                <div className="text-[0.85rem] text-gray-500 leading-relaxed mb-3">{f.desc}</div>
                <span className={`inline-block text-[0.7rem] font-bold px-2.5 py-1 rounded-full ${
                  f.proOnly ? 'bg-pink-100 text-pink-700' : 'bg-green-100 text-green-700'
                }`}>
                  {f.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── PRICING ───────────────────────────────────────────────────── */}
      <RevealSection className="py-20 px-5 bg-gray-50" id="pricing">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <PillLabel>💰 Pricing</PillLabel>
            <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900 mb-3">
              Simple pricing. Unmatched value.
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Free for 7 days. Then simple monthly billing. 7-day cashback guarantee.
            </p>

            {/* Toggle */}
            <div className="flex items-center gap-3 justify-center mt-6">
              <span className="text-sm text-gray-500">Monthly</span>
              <button
                onClick={() => setYearly(y => !y)}
                className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer border-none ${yearly ? 'bg-gray-900' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${yearly ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
              <span className="text-sm text-gray-500">
                Yearly <span className="bg-green-100 text-green-700 text-[0.7rem] font-bold px-2 py-0.5 rounded-full ml-1">Save 25%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.values(PLANS).map(plan => (
              <PricingCard key={plan.id} plan={plan} yearly={yearly} onSelect={handlePlanSelect} />
            ))}
          </div>

          <p className="text-center text-[0.78rem] text-gray-400 mt-6">
            {POLICY.refundNote}
          </p>
        </div>
      </RevealSection>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────── */}
      <RevealSection className="py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <PillLabel>⭐ Testimonials</PillLabel>
            <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900">
              See what people are saying
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { emoji:'🎸', name:'Carlos M.', role:'Music Artist · 42K', stars:5, text:'"Finally a bio link tool that understands musicians. The built-in music player and tour dates set up in 2 minutes. Free for 7 days — no brainer."' },
              { emoji:'🩺', name:'Dr. Priya S.', role:'General Practitioner', stars:5, text:'"The doctor preset had my appointment booking live in 5 minutes. My previous platform was $9/mo for fewer features. This is exceptional."' },
              { emoji:'✈️', name:'Jade K.', role:'Travel Blogger · 180K', stars:5, text:'"The travel theme with the map block is stunning. Previous tools charged $9/mo for a worse design. Next-level features, unmatched value."' },
              { emoji:'🎬', name:'Alex T.', role:'YouTube Creator · 230K', stars:5, text:'"My YouTube gallery syncs automatically. Subscribers from Instagram can watch my videos without leaving my bio page. Incredible."' },
              { emoji:'💼', name:'Sarah L.', role:'Brand Consultant', stars:5, text:'"$4.59/month for everything. I get a custom domain, analytics, animated backgrounds, and gorgeous themes. My old tool was $9 for less."' },
              { emoji:'📚', name:'Prof. David W.', role:'University Lecturer', stars:5, text:'"My students use the resource links every day. The Campus theme looks professional. My whole department has switched."' },
            ].map((t, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
                <div className="text-[0.85rem] text-yellow-400 mb-3">{'★'.repeat(t.stars)}</div>
                <p className="text-[0.85rem] text-gray-500 italic leading-relaxed mb-5">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-lg">{t.emoji}</div>
                  <div>
                    <div className="font-bold text-[0.82rem] text-gray-900">{t.name}</div>
                    <div className="text-[0.72rem] text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 justify-center mt-8 text-[0.85rem] text-gray-400">
            <div className="flex">
              {['🎵','🎬','✈️','🩺','💪'].map((e,i)=>(
                <div key={i} className={`w-7 h-7 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-xs ${i>0?'-ml-2':''}`}>{e}</div>
              ))}
            </div>
            <span>+500,000 creators use {APP.name}</span>
          </div>
        </div>
      </RevealSection>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <RevealSection className="py-20 px-5 bg-gray-50" id="faq">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <PillLabel>FAQ</PillLabel>
            <h2 className="text-[clamp(2rem,3.5vw,2.8rem)] font-black tracking-tight text-gray-900">Got questions?</h2>
          </div>
          {[
            { q:`What is ${APP.name} and how is it different?`, a:`${APP.name} is a premium bio link builder built around your profession. Unlike Linktree or bio.link, we offer 50+ animated themes, live icon backgrounds, and purpose-built presets for doctors, musicians, YouTubers, and 12 other professions. Our Standard plan is $4.59/mo vs their $7–$9/mo.` },
            { q:'Is the 7-day trial really free?', a:`Yes. No credit card needed to browse and try. When you start your trial, you enter your card but are not charged for 7 days. If you cancel within 7 days, you pay nothing. If you are charged and are not satisfied, contact us within the 7-day window for a full cashback refund.` },
            { q:'What is the 7-day cashback policy?', a:POLICY.refundNote },
            { q:'How do profession presets work?', a:'You choose your profession during onboarding. We instantly build your page with the right blocks — a doctor gets booking + credentials, a musician gets a music player + tour dates, a YouTuber gets a video gallery. You can customise everything after.' },
            { q:'What is the Creator Pro plan?', a:'Creator Pro ($8.59/mo) adds a featured video block (YouTube, TikTok), a product/service showcase block, a styled About Me section, A/B link testing, heatmap analytics, and priority 24h support. Everything in Standard, plus powerful creator tools.' },
            { q:'Can I use my own domain?', a:'Yes. Custom domains are available on all paid plans. Connect yourdomain.com via DNS settings — we have a step-by-step guide. Your page lives at yourdomain.com instead of biolinks.io/yourname.' },
            { q:'What analytics do I get?', a:'All plans include: total views, click counts, click-through rate, top links, and visitor geography. Creator Pro adds real-time analytics, heatmaps, A/B testing, referral sources, and device breakdown.' },
            { q:'How is my public URL formatted?', a:`Your public profile URL is formatted as: ${APP.urlPrefix}yourname (e.g. biolinks/johndoe). This is the link you put in your Instagram bio, TikTok, X profile, and anywhere your audience finds you.` },
          ].map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </RevealSection>

      {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
      <RevealSection className="py-24 px-5 text-center border-t border-gray-100">
        <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-black tracking-tight text-gray-900 mb-4">
          Claim your link<br />before it's taken.
        </h2>
        <p className="text-gray-500 mb-8 text-[0.95rem]">
          Join 500,000+ professionals. Free for 7 days. No credit card required.
        </p>
        <div className="flex gap-2 max-w-[420px] mx-auto bg-gray-50 border border-gray-200 rounded-full p-1.5 pl-5 items-center">
          <input
            value={heroInput}
            onChange={e => setHeroInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleClaim()}
            placeholder="biolinks.io/yourname"
            className="flex-1 border-none bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
          />
          <button
            onClick={handleClaim}
            className="btn-gradient text-white text-[0.85rem] font-bold px-5 py-2.5 rounded-full border-none cursor-pointer flex-shrink-0"
          >
            Claim my link
          </button>
        </div>
      </RevealSection>

      <Footer />
    </div>
  )
}
