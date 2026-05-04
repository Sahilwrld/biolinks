import { useState } from 'react'
import { SOCIAL_PLATFORMS } from '../../data/config'
import PhoneMockup from '../../components/ui/PhoneMockup'

let nextId = 1

// Plan-based limits
const PLAN_LIMITS = {
  standard: {
    fixedSocials: ['instagram', 'x', 'snapchat'],   // forced, can't remove
    extraSocials: 0,                                  // no extra social platforms
    customLinks: 1,                                   // 1 manually-named custom link
  },
  creator: {
    fixedSocials: ['instagram', 'x', 'snapchat', 'youtube'],
    extraSocials: Infinity,
    customLinks: 8,
  },
}

export default function Step3Links({ data, plan, goNext, goBack }) {
  const limits = PLAN_LIMITS[plan?.id] || PLAN_LIMITS.standard
  const isCreator = plan?.id === 'creator'

  // Init socials: always include fixed ones
  const initSocials = () => {
    const fixed = limits.fixedSocials.map(id => ({
      platformId: id,
      value: data.socials?.find(s => s.platformId === id)?.value || '',
      fixed: true,
    }))
    const extra = (data.socials || []).filter(s => !limits.fixedSocials.includes(s.platformId))
    return isCreator ? [...fixed, ...extra] : fixed
  }

  const [socials, setSocials] = useState(initSocials)
  const [links,   setLinks]   = useState(data.links || [])
  const [showSocialPicker, setShowSocialPicker] = useState(false)

  // ── Custom links ──────────────────────────────────────────────────────
  const canAddLink = links.length < limits.customLinks
  const addLink = () => {
    if (!canAddLink) return
    setLinks(l => [...l, { id: nextId++, label: '', url: '', icon: '🔗' }])
  }
  const updateLink = (id, field, value) => setLinks(l => l.map(x => x.id === id ? { ...x, [field]: value } : x))
  const removeLink = (id) => setLinks(l => l.filter(x => x.id !== id))

  // ── Social handles ────────────────────────────────────────────────────
  const addSocial = (platform) => {
    if (socials.find(s => s.platformId === platform.id)) return
    setSocials(s => [...s, { platformId: platform.id, value: '', fixed: false }])
    setShowSocialPicker(false)
  }
  const updateSocial = (platformId, value) => setSocials(s => s.map(x => x.platformId === platformId ? { ...x, value } : x))
  const removeSocial = (platformId) => setSocials(s => s.filter(x => x.platformId !== platformId || x.fixed))

  // Preview
  const previewLinks = [
    ...links.filter(l => l.label).map(l => `${l.icon} ${l.label}`),
    ...socials.filter(s => s.value).map(s => {
      const p = SOCIAL_PLATFORMS.find(p => p.id === s.platformId)
      return `${p?.icon || '🔗'} ${p?.label || s.platformId}`
    }),
  ]

  const availableSocials = SOCIAL_PLATFORMS.filter(p =>
    !socials.find(s => s.platformId === p.id) && !limits.fixedSocials.includes(p.id)
  )

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="text-center mb-10">
        <div className="text-[0.75rem] font-bold text-gray-400 uppercase tracking-widest mb-2">Step 3 of 4</div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 mb-2">Add your links</h1>
        <p className="text-gray-500 text-sm">Add your social handles and custom links. All editable later.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left – editor */}
        <div className="flex flex-col gap-8">

          {/* Social handles */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-[0.88rem] font-bold text-gray-800">Social Handles</h3>
                <p className="text-[0.72rem] text-gray-400">
                  {isCreator
                    ? 'Instagram, X, Snapchat, YouTube + unlimited extras'
                    : 'Instagram, X & Snapchat — fixed on Standard plan'}
                </p>
              </div>
              {isCreator && availableSocials.length > 0 && (
                <button onClick={() => setShowSocialPicker(p => !p)}
                  className="text-[0.78rem] font-semibold text-indigo-600 bg-indigo-50 border-none px-3 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors">
                  + Add Social
                </button>
              )}
            </div>

            {isCreator && showSocialPicker && (
              <div className="border border-gray-100 rounded-2xl p-3 mb-3 bg-gray-50 grid grid-cols-3 gap-2">
                {availableSocials.map(p => (
                  <button key={p.id} onClick={() => addSocial(p)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-gray-100 text-left cursor-pointer hover:border-indigo-300 transition-colors text-[0.78rem] font-medium text-gray-700">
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
                      <div className="text-[0.7rem] text-gray-400 font-medium mb-0.5">
                        {platform?.label}
                        {s.fixed && <span className="ml-1.5 text-[0.6rem] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full font-bold">Fixed</span>}
                      </div>
                      <input
                        value={s.value}
                        onChange={e => updateSocial(s.platformId, e.target.value)}
                        placeholder={platform?.placeholder}
                        className="w-full border-none bg-transparent text-sm text-gray-800 outline-none placeholder-gray-300"
                      />
                    </div>
                    {!s.fixed && (
                      <button onClick={() => removeSocial(s.platformId)}
                        className="text-gray-300 hover:text-red-400 transition-colors border-none bg-transparent cursor-pointer text-lg leading-none">×</button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Custom links */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-[0.88rem] font-bold text-gray-800">Custom Links</h3>
                <p className="text-[0.72rem] text-gray-400">
                  {isCreator
                    ? `Up to 8 links (${links.length}/8 used)`
                    : `1 custom link on Standard (${links.length}/1 used)`}
                </p>
              </div>
              <button onClick={addLink} disabled={!canAddLink}
                className="text-[0.78rem] font-semibold text-indigo-600 bg-indigo-50 border-none px-3 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                + Add Link
              </button>
            </div>

            {!isCreator && links.length >= 1 && (
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-3">
                <span>💎</span>
                <div className="flex-1 text-[0.78rem] text-amber-700">
                  <span className="font-bold">Upgrade to Creator Pro</span> to add up to 8 custom links + advanced features.
                </div>
              </div>
            )}

            {links.length === 0 && (
              <div className="text-center py-6 border border-dashed border-gray-200 rounded-2xl text-[0.82rem] text-gray-400">
                {isCreator ? 'Add custom links — websites, shops, courses, booking pages.' : 'Add 1 custom link — your website, shop, or any URL.'}
              </div>
            )}

            <div className="flex flex-col gap-3">
              {links.map(link => (
                <div key={link.id} className="bg-white border border-gray-100 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <input value={link.icon} onChange={e => updateLink(link.id, 'icon', e.target.value)}
                      className="w-10 h-10 text-center text-xl border border-gray-200 rounded-xl bg-gray-50 outline-none cursor-pointer" title="Click to change icon emoji" />
                    <input value={link.label} onChange={e => updateLink(link.id, 'label', e.target.value)}
                      placeholder={isCreator ? 'Link title (e.g. Shop My Merch)' : 'Custom link name'}
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-400" />
                    <button onClick={() => removeLink(link.id)}
                      className="text-gray-300 hover:text-red-400 border-none bg-transparent cursor-pointer text-xl leading-none">×</button>
                  </div>
                  <input value={link.url} onChange={e => updateLink(link.id, 'url', e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-600 outline-none focus:border-indigo-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right – live preview */}
        <div className="flex flex-col items-center gap-4 sticky top-24">
          <div className="text-[0.78rem] font-semibold text-gray-400 uppercase tracking-wider">Live Preview</div>
          <PhoneMockup
            theme={data.theme}
            name={data.name || 'Your Name'}
            handle={data.handle ? `@${data.handle}` : '@yourhandle'}
            bio={data.bio || 'Your bio goes here'}
            links={previewLinks.length > 0 ? previewLinks : ['🔗 Add your first link', '📱 Social handle', '⭐ Custom link']}
            socials={socials.map(s => SOCIAL_PLATFORMS.find(p => p.id === s.platformId)?.icon || '🔗')}
            size="lg" animated={true} showIcons={true}
          />
        </div>
      </div>

      {/* Nav */}
      <div className="flex gap-4 mt-10 justify-between">
        <button onClick={goBack} className="px-6 py-3 rounded-full border border-gray-200 text-sm font-medium text-gray-600 cursor-pointer hover:border-gray-400 bg-white transition-colors">
          ← Back
        </button>
        <button onClick={() => goNext({ socials: socials.map(({fixed,...s})=>s), links })}
          className="btn-gradient text-white font-bold px-10 py-3 rounded-full border-none cursor-pointer text-sm">
          Continue to Checkout →
        </button>
      </div>
    </div>
  )
}
