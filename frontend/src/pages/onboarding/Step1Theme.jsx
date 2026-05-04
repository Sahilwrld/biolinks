import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { THEMES, THEME_CATEGORIES, isNewTheme } from '../../data/themes'
import { motion, AnimatePresence } from 'framer-motion'

const UNLOCKED_KEY = 'unlocked_premium_themes'

function getCustomThemesKey() {
  return 'custom_themes_user'
}
// Admin themes are global — visible to all users
function getAdminThemes() {
  try {
    return JSON.parse(localStorage.getItem('admin_custom_themes') || '[]')
      .map(t => ({ ...t, premium: true, premiumPrice: t.premiumPrice ?? 2.99 }))
  } catch { return [] }
}

function getUnlocked() {
  try { return JSON.parse(localStorage.getItem(UNLOCKED_KEY) || '[]') } catch { return [] }
}
function addUnlocked(id) {
  const list = getUnlocked()
  if (!list.includes(id)) localStorage.setItem(UNLOCKED_KEY, JSON.stringify([...list, id]))
}
function getCustomThemes() {
  try { return JSON.parse(localStorage.getItem(getCustomThemesKey()) || '[]') } catch { return [] }
}
function saveCustomTheme(theme) {
  const key  = getCustomThemesKey()
  const list = getCustomThemes()
  const existing = list.findIndex(t => t.id === theme.id)
  if (existing >= 0) list[existing] = theme
  else list.push(theme)
  localStorage.setItem(key, JSON.stringify(list))
}

// ── Premium Unlock Modal ──────────────────────────────────────────────────
function PremiumModal({ theme, onClose, onUnlock }) {
  const navigate = useNavigate()
  const [done, setDone] = useState(false)

  const handlePay = () => {
    const isLoggedIn = !!localStorage.getItem('bl_token')

    // Not logged in → send to signup, preserve theme intent
    if (!isLoggedIn) {
      sessionStorage.setItem('pending_theme_id', theme.id)
      onClose()
      navigate('/auth/signup')
      return
    }

    // Logged in → go to full onboarding with theme pre-selected (checkout handles payment)
    sessionStorage.setItem('pending_theme_id', theme.id)
    onClose()
    navigate(`/start?themeId=${theme.id}`)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl"
      >
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 text-[0.72rem] font-bold rounded-full mb-4">
            💎 Premium Theme
          </div>
          <div className="w-32 h-48 mx-auto rounded-2xl overflow-hidden border border-gray-100 mb-4 flex flex-col items-center justify-center"
            style={{ background: theme.bg, backgroundSize: theme.bgAnim ? '300% 300%' : undefined }}>
            <div style={{ width:36, height:36, borderRadius:'50%', border:`2px solid ${theme.accent}`, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', marginBottom:6 }}>👤</div>
            <div style={{ color:theme.text, fontWeight:700, fontSize:'0.6rem', marginBottom:2 }}>Your Name</div>
            <div style={{ color:theme.accent, fontSize:'0.52rem', marginBottom:6 }}>@handle</div>
            <div style={{ width:'80%', background:theme.buttonBg, color:theme.buttonText, fontSize:'0.48rem', fontWeight:600, padding:'4px 6px', borderRadius:theme.buttonRadius, textAlign:'center' }}>🔗 My Link</div>
          </div>
          <h3 className="text-xl font-black text-gray-900 mb-1">{theme.name}</h3>
          <p className="text-gray-400 text-sm">Unlock this premium theme once, use it forever.</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700">One-time unlock</span>
          <span className="text-xl font-black text-gray-900">${theme.premiumPrice}</span>
        </div>

        {done ? (
          <div className="text-center py-3 text-green-600 font-bold">✓ Unlocked! Selecting theme…</div>
        ) : (
          <button onClick={handlePay}
            className="w-full btn-gradient text-white font-bold py-3.5 rounded-2xl border-none cursor-pointer text-sm">
            {`Unlock for $${theme.premiumPrice} →`}
          </button>
        )}
        <button onClick={onClose} className="w-full mt-3 text-[0.8rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-600">
          Maybe later
        </button>
      </motion.div>
    </div>
  )
}

// ── Custom Upload Modal ───────────────────────────────────────────────────
function UploadModal({ onClose, onSave }) {
  const fileRef = useRef()
  const [imgSrc, setImgSrc]   = useState(null)
  const [angle, setAngle]     = useState(0)
  const [scale, setScale]     = useState(1)
  const [posX, setPosX]       = useState(50)  // crop offset % horizontal
  const [posY, setPosY]       = useState(50)  // crop offset % vertical
  const [name, setName]       = useState('My Custom Theme')
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => { setImgSrc(ev.target.result); setAngle(0); setScale(1); setPosX(50); setPosY(50) }
    reader.readAsDataURL(file)
  }

  // CSS for the image inside the fixed-size crop window
  const imgStyle = {
    position: 'absolute', top: '50%', left: '50%',
    transform: `translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`,
    transformOrigin: `${posX}% ${posY}%`,
    minWidth: '100%', minHeight: '100%',
    width: 'auto', height: 'auto', objectFit: 'cover',
  }

  // Build CSS background string with the transforms encoded as position
  const buildBg = () => {
    if (!imgSrc) return '#333'
    return `url("${imgSrc}") ${posX}% ${posY}% / cover no-repeat`
  }

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const id = `custom-${Date.now()}`
    const customTheme = {
      id, name, category: 'premium',
      premium: true, premiumPrice: 0, custom: true,
      bg: buildBg(),
      bgAnim: false,
      text: '#ffffff', subtext: 'rgba(255,255,255,0.7)',
      buttonBg: 'rgba(255,255,255,0.2)', buttonText: '#ffffff', buttonRadius: '12px',
      accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'none',
      addedAt: new Date().toISOString().slice(0,10),
    }
    saveCustomTheme(customTheme)
    setLoading(false)
    setDone(true)
    setTimeout(() => { onSave(customTheme); onClose() }, 800)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-xl font-black text-gray-900">Upload Background</h3>
            <p className="text-[0.78rem] text-gray-400">Resize, crop and tilt to fit perfectly</p>
          </div>
          <div className="bg-amber-100 text-amber-700 text-[0.72rem] font-bold px-2.5 py-1 rounded-full">$2.99</div>
        </div>

        {!imgSrc ? (
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-gray-200 rounded-2xl text-center cursor-pointer hover:border-indigo-300 transition-colors mb-4 py-10"
          >
            <div className="text-4xl mb-2">🖼️</div>
            <div className="text-sm font-semibold text-gray-600">Click to upload image</div>
            <div className="text-[0.75rem] text-gray-400 mt-1">JPG, PNG, WEBP — any size</div>
          </div>
        ) : (
          <>
            {/* Live crop/transform preview */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[0.75rem] font-semibold text-gray-600">Preview (crop window)</span>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="text-[0.72rem] text-indigo-600 bg-indigo-50 border-none px-2.5 py-1 rounded-full cursor-pointer hover:bg-indigo-100"
                >
                  Change image
                </button>
              </div>
              {/* Fixed crop frame — overflow hidden simulates the crop */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200" style={{ height: 200 }}>
                <img src={imgSrc} alt="" style={imgStyle} draggable={false} />
                {/* Crosshair to show center reference */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-px h-full bg-white/20" />
                  <div className="absolute h-px w-full bg-white/20" />
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col gap-3 mb-4">
              <div>
                <label className="block text-[0.75rem] font-semibold text-gray-600 mb-1">Theme Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="input text-sm" />
              </div>

              <div>
                <label className="flex justify-between text-[0.75rem] font-semibold text-gray-600 mb-1">
                  <span>Tilt / Rotate</span><span className="text-gray-400">{angle}°</span>
                </label>
                <input type="range" min="-180" max="180" value={angle}
                  onChange={e => setAngle(+e.target.value)} className="w-full accent-indigo-500" />
              </div>

              <div>
                <label className="flex justify-between text-[0.75rem] font-semibold text-gray-600 mb-1">
                  <span>Zoom / Scale</span><span className="text-gray-400">{scale.toFixed(1)}×</span>
                </label>
                <input type="range" min="0.5" max="4" step="0.05" value={scale}
                  onChange={e => setScale(+e.target.value)} className="w-full accent-indigo-500" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex justify-between text-[0.75rem] font-semibold text-gray-600 mb-1">
                    <span>Crop X</span><span className="text-gray-400">{posX}%</span>
                  </label>
                  <input type="range" min="0" max="100" value={posX}
                    onChange={e => setPosX(+e.target.value)} className="w-full accent-pink-500" />
                </div>
                <div>
                  <label className="flex justify-between text-[0.75rem] font-semibold text-gray-600 mb-1">
                    <span>Crop Y</span><span className="text-gray-400">{posY}%</span>
                  </label>
                  <input type="range" min="0" max="100" value={posY}
                    onChange={e => setPosY(+e.target.value)} className="w-full accent-pink-500" />
                </div>
              </div>

              <button onClick={() => { setAngle(0); setScale(1); setPosX(50); setPosY(50) }}
                className="text-[0.72rem] text-gray-400 border-none bg-transparent cursor-pointer hover:text-gray-600 text-left">
                ↺ Reset adjustments
              </button>
            </div>
          </>
        )}

        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

        <div className="bg-gray-50 rounded-2xl p-3 mb-4 text-[0.75rem] text-gray-500">
          💎 One-time $2.99 unlock — your custom background is saved permanently to your profile only.
        </div>

        {done ? (
          <div className="text-center py-3 text-green-600 font-bold">✓ Saved! Applying theme…</div>
        ) : (
          <button onClick={handleSave} disabled={!imgSrc || loading}
            className="w-full btn-gradient text-white font-bold py-3.5 rounded-2xl border-none cursor-pointer text-sm disabled:opacity-50">
            {loading ? 'Saving…' : 'Save Custom Background — $2.99 →'}
          </button>
        )}
        <button onClick={onClose} className="w-full mt-3 text-[0.8rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-600">
          Cancel
        </button>
      </motion.div>
    </div>
  )
}

// ── Main Step ─────────────────────────────────────────────────────────────
export default function Step1Theme({ data, goNext }) {
  const navigate = useNavigate()
  const [cat, setCat]           = useState('all')
  const [selected, setSelected] = useState(data.theme)
  const [unlocked, setUnlocked] = useState(getUnlocked)
  const [premiumModal, setPremiumModal] = useState(null)
  const [uploadModal, setUploadModal]   = useState(false)
  const [customThemes, setCustomThemes] = useState(getCustomThemes)
  const [adminThemes]                   = useState(getAdminThemes)

  const handleContinue = () => {
    if (selectedIsLocked) {
      setPremiumModal(selected) // open payment modal
      return
    }
    const isLoggedIn = !!localStorage.getItem('bl_token')
    if (!isLoggedIn) {
      sessionStorage.setItem('pending_theme_id', selected?.id || '')
      navigate('/auth/signup')
      return
    }
    goNext({ theme: selected })
  }

  const allThemes = [...THEMES, ...adminThemes, ...customThemes]
  const filtered  = cat === 'all'
    ? allThemes
    : allThemes.filter(t => t.category === cat)

  const handleThemeClick = (theme) => {
    setSelected(theme) // always update selection immediately
    if (theme.premium && theme.premiumPrice > 0 && !unlocked.includes(theme.id)) {
      setPremiumModal(theme) // also open payment modal if locked
    }
  }

  const handleUnlock  = (theme) => { setUnlocked(getUnlocked()); setSelected(theme); setPremiumModal(null) }
  const handleCustomSave = (theme) => { setCustomThemes(getCustomThemes()); setSelected(theme) }

  const selectedIsLocked = selected?.premium && (selected?.premiumPrice ?? 0) > 0 && !unlocked.includes(selected?.id)

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="text-center mb-8">
        <div className="text-[0.75rem] font-bold text-gray-400 uppercase tracking-widest mb-2">Step 1 of 4</div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 mb-2">Choose your theme</h1>
        <p className="text-gray-500 text-sm">Pick the one that matches your vibe. You can change it anytime.</p>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap justify-center mb-6">
        {THEME_CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)}
            className={`px-3.5 py-1.5 rounded-full text-[0.78rem] font-medium border cursor-pointer transition-all ${
              cat === c.id
                ? c.isPremium ? 'bg-amber-500 text-white border-amber-500' : 'bg-gray-900 text-white border-gray-900'
                : c.isPremium ? 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Upload own background CTA */}
      <div className="flex justify-center mb-6">
        <button onClick={() => setUploadModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-dashed border-indigo-300 text-indigo-600 text-[0.82rem] font-semibold bg-indigo-50 cursor-pointer hover:bg-indigo-100 transition-colors">
          🖼️ Upload your own background — $2.99
        </button>
      </div>

      {/* Theme grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
        {filtered.map(theme => {
          const isSel    = selected?.id === theme.id
          const isLocked = theme.premium && theme.premiumPrice > 0 && !unlocked.includes(theme.id)
          const isNew    = isNewTheme(theme)

          return (
            <div key={theme.id} onClick={() => handleThemeClick(theme)}
              className={`cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-200 relative ${
                isSel && isLocked  ? 'border-amber-500 shadow-xl shadow-amber-100' :
                isSel              ? 'border-indigo-500 shadow-xl shadow-indigo-100' :
                                     'border-transparent hover:border-gray-300'
              }`}
              style={{ transform: isSel ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)' }}
            >
              {/* Badges */}
              <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                {theme.premium && (
                  <span className="bg-amber-400 text-amber-900 text-[0.55rem] font-black px-1.5 py-0.5 rounded-full shadow">💎 PREMIUM</span>
                )}
                {isNew && (
                  <span className="bg-green-500 text-white text-[0.55rem] font-black px-1.5 py-0.5 rounded-full shadow">✨ NEW</span>
                )}
              </div>

              {/* Lock badge — corner only, theme stays fully visible */}
              {isLocked && (
                <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1 bg-black/70 backdrop-blur-sm text-white text-[0.6rem] font-bold px-2 py-1 rounded-full shadow-lg">
                  🔒 ${theme.premiumPrice}
                </div>
              )}

              {/* Mini phone preview — mirrors LiveBackground CSS exactly */}
              <div style={{
                background: theme.bg,
                backgroundSize: theme.bgAnim ? '300% 300%' : undefined,
                height: 200,
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: '20px 12px 14px', position: 'relative', overflow: 'hidden',
                fontFamily: theme.font,
              }}>
                <div style={{ position:'absolute', top:8, left:'50%', transform:'translateX(-50%)', width:50, height:12, background:'rgba(0,0,0,0.45)', borderRadius:10 }} />
                <div style={{ width:40, height:40, borderRadius:'50%', border:`2px solid ${theme.accent}`, background:'rgba(255,255,255,0.12)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', marginBottom:7 }}>👤</div>
                <div style={{ color:theme.text, fontWeight:700, fontSize:'0.68rem', marginBottom:1 }}>Your Name</div>
                <div style={{ color:theme.accent, fontSize:'0.58rem', marginBottom:8 }}>@handle</div>
                {['🔗 Main Link','📱 Follow','⭐ Featured'].map((l,i)=>(
                  <div key={i} style={{ width:'100%', background:theme.buttonBg, color:theme.buttonText, fontSize:'0.52rem', fontWeight:600, padding:'5px', borderRadius:theme.buttonRadius, textAlign:'center', marginBottom:4 }}>{l}</div>
                ))}
              </div>

              <div className="px-3 py-2 bg-white">
                <div className="text-[0.75rem] font-bold text-gray-800 truncate">{theme.name}</div>
                <div className="text-[0.62rem] text-gray-400 capitalize">{theme.category}</div>
              </div>
              {isSel && (
                <div className={`text-white text-center text-[0.68rem] font-bold py-1 ${isLocked ? 'bg-amber-500' : 'bg-indigo-500'}`}>
                  {isLocked ? '🔒 Unlock to use' : '✓ Selected'}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer CTA */}
      <div className="sticky bottom-5 flex flex-col items-center gap-2">
        <button onClick={handleContinue} disabled={!selected}
          className={`font-bold px-10 py-3.5 rounded-full border-none cursor-pointer text-[0.95rem] shadow-xl disabled:opacity-40 transition-all ${
            selectedIsLocked
              ? 'bg-amber-500 hover:bg-amber-400 text-white'
              : 'btn-gradient text-white'
          }`}>
          {selectedIsLocked
            ? `🔒 Unlock "${selected?.name}" — $${selected?.premiumPrice} →`
            : `Continue with "${selected?.name}" →`}
        </button>
        {selectedIsLocked && (
          <p className="text-[0.72rem] text-gray-400">One-time unlock · yours forever</p>
        )}
      </div>

      <AnimatePresence>
        {premiumModal && (
          <PremiumModal theme={premiumModal} onClose={() => setPremiumModal(null)} onUnlock={handleUnlock} />
        )}
        {uploadModal && (
          <UploadModal onClose={() => setUploadModal(false)} onSave={handleCustomSave} />
        )}
      </AnimatePresence>
    </div>
  )
}
