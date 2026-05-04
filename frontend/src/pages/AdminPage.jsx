import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { THEMES, THEME_CATEGORIES } from '../data/themes'
import { APP } from '../data/config'
import { auth as authApi } from '../lib/api'
const ADMIN_THEMES_KEY = 'admin_custom_themes'

function getAdminThemes() {
  try { return JSON.parse(localStorage.getItem(ADMIN_THEMES_KEY) || '[]') } catch { return [] }
}
function saveAdminThemes(list) {
  localStorage.setItem(ADMIN_THEMES_KEY, JSON.stringify(list))
}

const CATEGORIES = THEME_CATEGORIES.filter(c => c.id !== 'all').map(c => c.id)

const BLANK_THEME = {
  name: '', category: 'minimal',
  premium: false, premiumPrice: 2.99,
  bg: '#ffffff', bgAnim: false,
  text: '#111111', subtext: '#666666',
  buttonBg: '#111111', buttonText: '#ffffff', buttonRadius: '12px',
  accent: '#6366f1', font: 'Inter, sans-serif', iconPack: 'none',
}

// ── Login Gate ─────────────────────────────────────────────────────────────
function LoginGate({ onLogin }) {
  const [pw, setPw]   = useState('')
  const [err, setErr] = useState(false)

  const handle = (e) => {
    e.preventDefault()
    if (pw === ADMIN_PASSWORD) { onLogin() }
    else { setErr(true); setPw('') }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-5">
      <motion.div
        initial={{ opacity:0, y:24 }}
        animate={{ opacity:1, y:0 }}
        className="w-full max-w-sm bg-gray-800 rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">🔐</div>
          <h1 className="text-2xl font-black text-white mb-1">Admin Panel</h1>
          <p className="text-gray-400 text-sm">{APP.name} — Restricted Access</p>
        </div>

        {err && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 text-sm rounded-xl px-4 py-3 mb-4">
            Incorrect password. Access denied.
          </div>
        )}

        <form onSubmit={handle} className="flex flex-col gap-3">
          <input
            type="password" value={pw} onChange={e => { setPw(e.target.value); setErr(false) }}
            placeholder="Admin password"
            className="w-full px-4 py-3 rounded-xl bg-gray-700 border border-gray-600 text-white placeholder-gray-500 outline-none focus:border-indigo-500"
          />
          <button type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl border-none cursor-pointer transition-colors">
            Enter Admin Panel →
          </button>
        </form>
      </motion.div>
    </div>
  )
}

// ── Theme Editor Modal ─────────────────────────────────────────────────────
function ThemeEditorModal({ theme, onSave, onClose }) {
  const [form, setForm] = useState({ ...BLANK_THEME, ...theme })
  const [imgFile, setImgFile] = useState(null)

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImgFile(ev.target.result)
      setForm(f => ({ ...f, bg: `url("${ev.target.result}") center/cover no-repeat` }))
    }
    reader.readAsDataURL(file)
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ scale:0.95, opacity:0 }}
        animate={{ scale:1, opacity:1 }}
        className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl my-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-gray-900">{theme?.id ? 'Edit Theme' : 'New Theme'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 border-none bg-transparent cursor-pointer text-2xl">×</button>
        </div>

        <div className="flex gap-4 mb-6">
          {/* Preview */}
          <div className="flex-shrink-0">
            <div className="w-24 h-36 rounded-xl overflow-hidden border border-gray-100 flex flex-col items-center justify-center"
              style={{ background: form.bg, fontFamily: form.font }}>
              <div style={{ width:28, height:28, borderRadius:'50%', border:`2px solid ${form.accent}`, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', marginBottom:4 }}>👤</div>
              <div style={{ color:form.text, fontWeight:700, fontSize:'0.5rem', marginBottom:1 }}>Preview</div>
              <div style={{ color:form.accent, fontSize:'0.42rem', marginBottom:4 }}>@handle</div>
              <div style={{ width:'80%', background:form.buttonBg, color:form.buttonText, fontSize:'0.38rem', fontWeight:600, padding:'3px', borderRadius:form.buttonRadius, textAlign:'center' }}>🔗 Link</div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-3">
            <div>
              <label className="block text-[0.75rem] font-semibold text-gray-600 mb-1">Theme Name *</label>
              <input value={form.name} onChange={e => set('name', e.target.value)} className="input text-sm" placeholder="Theme name" />
            </div>
            <div>
              <label className="block text-[0.75rem] font-semibold text-gray-600 mb-1">Category</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}
                className="input text-sm capitalize">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Background Color / Gradient</label>
            <input value={form.bg} onChange={e => set('bg', e.target.value)} className="input text-xs" placeholder="#ffffff or linear-gradient(...)" />
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Or Upload Wallpaper</label>
            <label className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-xl cursor-pointer text-[0.75rem] text-gray-600 hover:border-indigo-400 transition-colors">
              🖼️ Choose Image
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </label>
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Main Text Color</label>
            <div className="flex gap-2">
              <input type="color" value={form.text} onChange={e => set('text', e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
              <input value={form.text} onChange={e => set('text', e.target.value)} className="input text-xs flex-1" />
            </div>
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Subtext Color</label>
            <div className="flex gap-2">
              <input type="color" value={form.subtext} onChange={e => set('subtext', e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
              <input value={form.subtext} onChange={e => set('subtext', e.target.value)} className="input text-xs flex-1" />
            </div>
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Button Background</label>
            <input value={form.buttonBg} onChange={e => set('buttonBg', e.target.value)} className="input text-xs" placeholder="rgba(...) or #hex" />
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Button Text Color</label>
            <div className="flex gap-2">
              <input type="color" value={form.buttonText} onChange={e => set('buttonText', e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
              <input value={form.buttonText} onChange={e => set('buttonText', e.target.value)} className="input text-xs flex-1" />
            </div>
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Button Border Radius</label>
            <input value={form.buttonRadius} onChange={e => set('buttonRadius', e.target.value)} className="input text-xs" placeholder="12px or 50px" />
          </div>
          <div>
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Accent Color</label>
            <div className="flex gap-2">
              <input type="color" value={form.accent} onChange={e => set('accent', e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
              <input value={form.accent} onChange={e => set('accent', e.target.value)} className="input text-xs flex-1" />
            </div>
          </div>
          <div className="col-span-2">
            <label className="block text-[0.72rem] font-semibold text-gray-600 mb-1">Font Family</label>
            <input value={form.font} onChange={e => set('font', e.target.value)} className="input text-xs" placeholder="Inter, sans-serif" />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.premium} onChange={e => set('premium', e.target.checked)} className="accent-amber-500 w-4 h-4" />
            <span className="text-[0.8rem] font-semibold text-gray-700">💎 Premium Theme</span>
          </label>
          {form.premium && (
            <div className="flex items-center gap-2">
              <span className="text-[0.75rem] text-gray-500">Price:</span>
              <input type="number" step="0.01" value={form.premiumPrice}
                onChange={e => set('premiumPrice', +e.target.value)}
                className="w-20 px-2 py-1.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-amber-400" />
              <span className="text-[0.75rem] text-gray-500">USD</span>
            </div>
          )}
          <label className="flex items-center gap-2 cursor-pointer ml-auto">
            <input type="checkbox" checked={form.bgAnim} onChange={e => set('bgAnim', e.target.checked)} className="accent-indigo-500 w-4 h-4" />
            <span className="text-[0.8rem] font-semibold text-gray-700">Animate BG</span>
          </label>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 cursor-pointer hover:border-gray-400 bg-white">
            Cancel
          </button>
          <button
            onClick={() => { if (form.name) onSave({ ...form, id: theme?.id || `admin-${Date.now()}`, addedAt: theme?.addedAt || new Date().toISOString().slice(0,10) }) }}
            disabled={!form.name}
            className="flex-1 btn-gradient text-white font-bold py-3 rounded-xl border-none cursor-pointer text-sm disabled:opacity-50">
            {theme?.id ? 'Save Changes' : 'Create Theme'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

// ── Admin Dashboard ────────────────────────────────────────────────────────
function AdminDashboard() {
  const navigate = useNavigate()
  const [adminThemes, setAdminThemes] = useState(getAdminThemes)
  const [section, setSection]   = useState('themes')
  const [editingTheme, setEditingTheme] = useState(null)
  const [showEditor, setShowEditor] = useState(false)
  const [search, setSearch] = useState('')

  const allThemes = [...THEMES, ...adminThemes]
  const filtered  = allThemes.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  )

  const saveTheme = (theme) => {
    const list = getAdminThemes()
    const idx  = list.findIndex(t => t.id === theme.id)
    if (idx >= 0) list[idx] = theme
    else list.push(theme)
    saveAdminThemes(list)
    setAdminThemes(getAdminThemes())
    setShowEditor(false)
    setEditingTheme(null)
  }

  const deleteTheme = (id) => {
    const list = getAdminThemes().filter(t => t.id !== id)
    saveAdminThemes(list)
    setAdminThemes(list)
  }

  const isAdminTheme = (id) => adminThemes.some(t => t.id === id)

  const now = new Date()
  const isNewBadge = (t) => {
    if (!t.addedAt) return false
    return (now - new Date(t.addedAt)) / (1000*60*60*24) <= 30
  }

  const SECTIONS = [
    { id:'themes',  label:'🎨 Themes',   count: allThemes.length },
    { id:'premium', label:'💎 Premium',  count: allThemes.filter(t=>t.premium).length },
    { id:'travel',  label:'✈️ Travel',   count: allThemes.filter(t=>t.category==='travel').length },
    { id:'stats',   label:'📊 Stats',    count: null },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Top bar */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-[0.6rem]">BL</div>
          <div>
            <div className="font-black text-white">Admin Panel</div>
            <div className="text-[0.7rem] text-gray-500">{APP.name} — Internal Dashboard</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')}
            className="text-[0.78rem] text-gray-400 hover:text-white bg-transparent border-none cursor-pointer px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors">
            ← View Site
          </button>
          <button onClick={() => navigate('/dashboard')}
            className="text-[0.78rem] bg-gray-800 text-gray-300 border-none cursor-pointer px-3 py-1.5 rounded-lg hover:bg-gray-700 transition-colors">
            Dashboard
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-48 border-r border-gray-800 min-h-[calc(100vh-60px)] p-4">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setSection(s.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-[0.82rem] font-semibold border-none cursor-pointer transition-colors mb-1 flex items-center justify-between ${
                section === s.id ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 bg-transparent'
              }`}>
              <span>{s.label}</span>
              {s.count !== null && <span className="text-[0.65rem] opacity-70">{s.count}</span>}
            </button>
          ))}
        </aside>

        {/* Main */}
        <main className="flex-1 p-6">

          {(section === 'themes' || section === 'premium' || section === 'travel') && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-black text-white">
                    {section === 'themes' ? 'All Themes' : section === 'premium' ? '💎 Premium Themes' : '✈️ Travel Themes'}
                  </h2>
                  <p className="text-[0.78rem] text-gray-500">Manage and create themes. Changes go live immediately.</p>
                </div>
                <button onClick={() => { setEditingTheme(null); setShowEditor(true) }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2.5 rounded-xl border-none cursor-pointer text-sm transition-colors">
                  + New Theme
                </button>
              </div>

              {/* Search */}
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search themes…"
                className="w-full max-w-sm px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-indigo-500 text-sm mb-5" />

              {/* Themes table */}
              <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <div className="grid grid-cols-[48px_1fr_100px_80px_80px_100px_120px] gap-3 px-4 py-3 border-b border-gray-800 text-[0.7rem] font-bold text-gray-500 uppercase tracking-wider">
                  <div></div>
                  <div>Name</div>
                  <div>Category</div>
                  <div>Type</div>
                  <div>Price</div>
                  <div>Added</div>
                  <div>Actions</div>
                </div>

                {filtered
                  .filter(t =>
                    section === 'themes' ? true :
                    section === 'premium' ? t.premium :
                    t.category === 'travel'
                  )
                  .map(theme => (
                    <div key={theme.id}
                      className="grid grid-cols-[48px_1fr_100px_80px_80px_100px_120px] gap-3 px-4 py-3 border-b border-gray-800 items-center hover:bg-gray-800/50 transition-colors">
                      {/* Color swatch */}
                      <div className="w-9 h-9 rounded-lg flex-shrink-0" style={{ background: theme.bg }} />
                      {/* Name */}
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          {theme.name}
                          {isNewBadge(theme) && <span className="text-[0.55rem] bg-green-500 text-white px-1.5 py-0.5 rounded-full font-black">NEW</span>}
                        </div>
                        <div className="text-[0.65rem] text-gray-500 font-mono">{theme.id}</div>
                      </div>
                      {/* Category */}
                      <div className="text-[0.75rem] text-gray-400 capitalize">{theme.category}</div>
                      {/* Type */}
                      <div>
                        {theme.premium
                          ? <span className="text-[0.65rem] bg-amber-900/50 text-amber-400 px-2 py-0.5 rounded-full font-bold">Premium</span>
                          : <span className="text-[0.65rem] bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full font-bold">Free</span>}
                      </div>
                      {/* Price */}
                      <div className="text-[0.78rem] text-gray-400">
                        {theme.premium ? `$${theme.premiumPrice}` : '—'}
                      </div>
                      {/* Added */}
                      <div className="text-[0.7rem] text-gray-500">{theme.addedAt || '—'}</div>
                      {/* Actions */}
                      <div className="flex gap-2">
                        {isAdminTheme(theme.id) ? (
                          <>
                            <button onClick={() => { setEditingTheme(theme); setShowEditor(true) }}
                              className="text-[0.72rem] bg-gray-700 hover:bg-gray-600 text-white px-2.5 py-1.5 rounded-lg border-none cursor-pointer transition-colors">
                              Edit
                            </button>
                            <button onClick={() => deleteTheme(theme.id)}
                              className="text-[0.72rem] bg-red-900/50 hover:bg-red-800 text-red-400 px-2.5 py-1.5 rounded-lg border-none cursor-pointer transition-colors">
                              Del
                            </button>
                          </>
                        ) : (
                          <span className="text-[0.65rem] text-gray-600 italic">built-in</span>
                        )}
                      </div>
                    </div>
                  ))}
              </div>

              <div className="mt-4 text-[0.75rem] text-gray-600">
                Showing {filtered.filter(t => section === 'themes' ? true : section === 'premium' ? t.premium : t.category === 'travel').length} themes · {adminThemes.length} admin-created
              </div>
            </>
          )}

          {section === 'stats' && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-black text-white">Platform Stats</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label:'Total Themes', value: THEMES.length + adminThemes.length, icon:'🎨' },
                  { label:'Premium Themes', value: allThemes.filter(t=>t.premium).length, icon:'💎' },
                  { label:'Travel Themes', value: allThemes.filter(t=>t.category==='travel').length, icon:'✈️' },
                  { label:'Admin Themes', value: adminThemes.length, icon:'⚙️' },
                ].map(s => (
                  <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="text-2xl font-black text-white">{s.value}</div>
                    <div className="text-[0.72rem] text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                <div className="font-bold text-white mb-4">Category Breakdown</div>
                <div className="flex flex-col gap-2">
                  {CATEGORIES.map(cat => {
                    const count = allThemes.filter(t => t.category === cat).length
                    const max   = Math.max(...CATEGORIES.map(c => allThemes.filter(t=>t.category===c).length))
                    return (
                      <div key={cat} className="flex items-center gap-3">
                        <span className="text-[0.75rem] text-gray-400 w-20 capitalize">{cat}</span>
                        <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(count/max)*100}%` }} />
                        </div>
                        <span className="text-[0.72rem] text-gray-500 w-6 text-right">{count}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-amber-900/20 border border-amber-800/50 rounded-2xl p-5">
                <div className="font-bold text-amber-400 mb-2">💎 Premium Revenue Potential</div>
                <div className="text-[0.82rem] text-gray-400">
                  {allThemes.filter(t=>t.premium).length} premium themes × $2.99 per unlock = up to{' '}
                  <span className="font-bold text-white">${(allThemes.filter(t=>t.premium).length * 2.99).toFixed(2)}</span> per user who unlocks all
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {showEditor && (
        <ThemeEditorModal
          theme={editingTheme}
          onSave={saveTheme}
          onClose={() => { setShowEditor(false); setEditingTheme(null) }}
        />
      )}
    </div>
  )
}

// ── Export ─────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)

  // Verify is_admin server-side on mount
  useState(() => {
    if (!authApi.isLoggedIn()) { navigate('/auth/login'); return }
    authApi.me()
      .then(({ user }) => {
        if (user.is_admin) setAuthed(true)
        else navigate('/dashboard')
      })
      .catch(() => navigate('/auth/login'))
      .finally(() => setChecking(false))
  })

  if (checking) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-indigo-500 animate-spin" />
    </div>
  )

  return authed ? <AdminDashboard /> : null
}
