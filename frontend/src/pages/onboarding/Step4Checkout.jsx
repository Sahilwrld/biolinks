import { useState } from 'react'
import { PLANS, POLICY, APP } from '../../data/config'
import { THEMES } from '../../data/themes'

function getUnlockedThemes() {
  try { return JSON.parse(localStorage.getItem('unlocked_premium_themes') || '[]') } catch { return [] }
}

function getAdminThemes() {
  try {
    return JSON.parse(localStorage.getItem('admin_custom_themes') || '[]')
      .map(t => ({ ...t, premium: true, premiumPrice: t.premiumPrice ?? 2.99 }))
  } catch { return [] }
}

export default function Step4Checkout({ data, setData, goNext, goBack }) {
  const plan  = PLANS[data.planId] || PLANS.standard
  const price = data.yearly ? plan.yearlyPrice : plan.price
  const theme = data.theme

  const allBrowseThemes = [...THEMES, ...getAdminThemes()]

  const isPremiumTheme   = theme?.premium && theme?.premiumPrice > 0
  const alreadyUnlocked  = getUnlockedThemes().includes(theme?.id)
  const chargesThemeUnlock = isPremiumTheme && !alreadyUnlocked

  const [email,  setEmail]  = useState(data.email || sessionStorage.getItem('user_email') || '')
  const [card,   setCard]   = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv,    setCvv]    = useState('')
  const [name,   setName]   = useState(data.name || '')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const trialEndDate = new Date(Date.now() + 7 * 86400000).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  })

  const handleCard   = (v) => {
    const digits = v.replace(/\D/g,'').slice(0,16)
    setCard(digits.replace(/(.{4})/g,'$1 ').trim())
  }
  const handleExpiry = (v) => {
    const d = v.replace(/\D/g,'').slice(0,4)
    setExpiry(d.length > 2 ? `${d.slice(0,2)}/${d.slice(2)}` : d)
  }

  const validate = () => {
    const e = {}
    if (!email.includes('@')) e.email = 'Enter a valid email.'
    if (card.replace(/\s/g,'').length < 16) e.card = 'Enter a valid card number.'
    if (expiry.length < 5) e.expiry = 'Enter expiry MM/YY.'
    if (cvv.length < 3) e.cvv = 'Enter CVV.'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    // Mark theme as unlocked if it was a premium charge
    if (chargesThemeUnlock) {
      const current = getUnlockedThemes()
      localStorage.setItem('unlocked_premium_themes', JSON.stringify([...current, theme.id]))
    }
    goNext({ email })
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <div className="text-center mb-10">
        <div className="text-[0.75rem] font-bold text-gray-400 uppercase tracking-widest mb-2">Step 4 of 4</div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 mb-2">Start your free trial</h1>
        <p className="text-gray-500 text-sm">You won't be charged until {trialEndDate}.</p>
      </div>

      {/* ── Theme browser strip ── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[0.8rem] font-bold text-gray-700">Browse Themes</div>
          <div className="text-[0.72rem] text-gray-400">Scroll to explore · click to switch</div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {allBrowseThemes.map(t => {
            const isSel = data.theme?.id === t.id
            return (
              <div
                key={t.id}
                onClick={() => setData(d => ({ ...d, theme: t }))}
                className={`flex-shrink-0 cursor-pointer rounded-2xl overflow-hidden border-2 transition-all ${
                  isSel ? 'border-indigo-500 shadow-lg shadow-indigo-100' : 'border-transparent hover:border-gray-300'
                }`}
                style={{ width: 90 }}
              >
                <div style={{
                  background: t.bg,
                  backgroundSize: t.bgAnim ? '300% 300%' : undefined,
                  height: 130,
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', padding: '8px 6px',
                  fontFamily: t.font, position: 'relative',
                }}>
                  {t.premium && (
                    <div className="absolute top-1 left-1 text-[0.45rem] font-black bg-amber-400 text-amber-900 px-1 py-0.5 rounded-full">💎</div>
                  )}
                  <div style={{ width:22, height:22, borderRadius:'50%', border:`1.5px solid ${t.accent}`, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.55rem', marginBottom:4 }}>👤</div>
                  <div style={{ color:t.text, fontWeight:700, fontSize:'0.38rem', marginBottom:2 }}>Your Name</div>
                  <div style={{ color:t.accent, fontSize:'0.32rem', marginBottom:4 }}>@handle</div>
                  <div style={{ width:'88%', background:t.buttonBg, color:t.buttonText, fontSize:'0.3rem', padding:'2.5px 4px', borderRadius:t.buttonRadius, textAlign:'center' }}>🔗 Link</div>
                </div>
                <div className="bg-white px-2 py-1.5">
                  <div className="text-[0.6rem] font-bold text-gray-800 truncate">{t.name}</div>
                </div>
                {isSel && (
                  <div className="bg-indigo-500 text-white text-center text-[0.55rem] font-bold py-0.5">✓ Selected</div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Order summary */}
      <div className="border border-gray-100 rounded-3xl overflow-hidden mb-8 shadow-sm">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
          <div className="text-[0.8rem] font-bold text-gray-500 uppercase tracking-wider">Order Summary</div>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Selected theme row */}
          {theme && (
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div
                className="w-14 h-20 rounded-xl flex-shrink-0 flex flex-col items-center justify-center overflow-hidden border border-gray-100"
                style={{ background: theme.bg, backgroundSize: theme.bgAnim ? '300% 300%' : undefined, fontFamily: theme.font }}
              >
                <div style={{ width:20, height:20, borderRadius:'50%', border:`1.5px solid ${theme.accent}`, background:'rgba(255,255,255,0.12)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.6rem', marginBottom:3 }}>👤</div>
                <div style={{ color:theme.text, fontSize:'0.38rem', fontWeight:700 }}>Your Name</div>
                <div style={{ color:theme.accent, fontSize:'0.32rem', marginBottom:3 }}>@handle</div>
                <div style={{ width:'80%', background:theme.buttonBg, color:theme.buttonText, fontSize:'0.28rem', padding:'2px 3px', borderRadius:theme.buttonRadius, textAlign:'center' }}>🔗 Link</div>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm text-gray-900 flex items-center gap-2">
                  {theme.name}
                  {isPremiumTheme && <span className="text-[0.6rem] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-black">💎 PREMIUM</span>}
                </div>
                <div className="text-[0.72rem] text-gray-400 capitalize">{theme.category} theme</div>
                {chargesThemeUnlock && (
                  <div className="text-[0.7rem] text-amber-600 font-semibold mt-0.5">One-time unlock included</div>
                )}
                {alreadyUnlocked && (
                  <div className="text-[0.7rem] text-green-600 font-semibold mt-0.5">✓ Already unlocked</div>
                )}
              </div>
              <div className="text-right flex-shrink-0">
                {chargesThemeUnlock
                  ? <div className="font-bold text-sm text-gray-900">${theme.premiumPrice}</div>
                  : <div className="font-bold text-sm text-green-600">Included</div>
                }
              </div>
            </div>
          )}

          {/* Plan line */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-gray-900">{APP.name} {plan.name}</div>
              <div className="text-[0.75rem] text-gray-400 italic">{plan.tagline}</div>
            </div>
            <div className="text-right">
              <div className="font-black text-lg text-gray-900">${price}<span className="text-sm font-normal text-gray-400">/mo</span></div>
              <div className="text-[0.65rem] text-gray-400">{data.yearly ? 'Billed yearly' : 'Billed monthly'}</div>
            </div>
          </div>

          {/* Trial line */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <div>
              <div className="text-sm text-gray-600">Subscription — 7-day free trial</div>
              <div className="text-[0.72rem] text-gray-400">First charge on {trialEndDate}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-green-600 text-sm">$0.00 today</div>
              <div className="text-[0.68rem] text-gray-400">${price}/mo after</div>
            </div>
          </div>

          {/* Combined total due today */}
          <div className="flex items-center justify-between border-t-2 border-gray-200 pt-4 mt-1">
            <div>
              <div className="font-black text-gray-900 text-base">Total Due Today</div>
              {chargesThemeUnlock && (
                <div className="text-[0.7rem] text-amber-600 mt-0.5">Includes premium theme unlock (non-refundable)</div>
              )}
            </div>
            <div className="text-right">
              <div className="font-black text-2xl text-gray-900">
                ${chargesThemeUnlock ? theme.premiumPrice.toFixed(2) : '0.00'}
              </div>
              {!chargesThemeUnlock && (
                <div className="text-[0.68rem] text-green-600 font-semibold">Nothing charged now</div>
              )}
            </div>
          </div>
        </div>

        {/* Refund policy */}
        <div className="bg-green-50 border-t border-green-100 px-6 py-3 flex items-start gap-2">
          <span className="text-green-500 text-sm flex-shrink-0 mt-0.5">🛡️</span>
          <p className="text-[0.72rem] text-green-700 leading-relaxed">
            <strong>7-day money-back guarantee on subscription.</strong> Cancel within your trial and pay nothing. Subscription charges after {trialEndDate} are refundable within 7 days.
          </p>
        </div>

        {chargesThemeUnlock && (
          <div className="bg-amber-50 border-t border-amber-100 px-6 py-3 flex items-start gap-2">
            <span className="text-amber-500 text-sm flex-shrink-0 mt-0.5">💎</span>
            <p className="text-[0.72rem] text-amber-700 leading-relaxed">
              <strong>Premium theme unlocks are non-refundable.</strong> Once unlocked, the theme is yours permanently across any plan.
            </p>
          </div>
        )}
      </div>

      {/* Payment form */}
      <div className="border border-gray-100 rounded-3xl overflow-hidden mb-6 shadow-sm">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="text-[0.8rem] font-bold text-gray-500 uppercase tracking-wider">Payment Details</div>
          <div className="flex gap-1 text-lg">💳</div>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Email Address</label>
            <input
              type="email" value={email}
              onChange={e => { setEmail(e.target.value); setErrors(er => ({ ...er, email:'' })) }}
              placeholder="you@example.com" className="input"
            />
            {errors.email && <p className="text-red-500 text-[0.72rem] mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Cardholder Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" className="input" />
          </div>

          <div>
            <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Card Number</label>
            <input
              value={card} onChange={e => handleCard(e.target.value)}
              placeholder="1234 5678 9012 3456" className="input font-mono tracking-wider"
            />
            {errors.card && <p className="text-red-500 text-[0.72rem] mt-1">{errors.card}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Expiry</label>
              <input value={expiry} onChange={e => handleExpiry(e.target.value)} placeholder="MM/YY" className="input" />
              {errors.expiry && <p className="text-red-500 text-[0.72rem] mt-1">{errors.expiry}</p>}
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">CVV</label>
              <input
                value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g,'').slice(0,4))}
                placeholder="123" className="input" type="password"
              />
              {errors.cvv && <p className="text-red-500 text-[0.72rem] mt-1">{errors.cvv}</p>}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleSubmit} disabled={loading}
        className="w-full btn-gradient text-white font-bold py-4 rounded-2xl border-none cursor-pointer text-[1rem] transition-opacity disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
            </svg>
            Processing…
          </span>
        ) : (
          `Start ${plan.trialDays}-Day Free Trial →`
        )}
      </button>

      <p className="text-center text-[0.72rem] text-gray-400 mt-3">
        🔒 Secured by 256-bit SSL encryption · Subscription refundable within {POLICY.trialDays} days
      </p>

      <div className="flex gap-4 mt-6 justify-start">
        <button onClick={goBack} className="px-6 py-3 rounded-full border border-gray-200 text-sm font-medium text-gray-500 cursor-pointer hover:border-gray-400 bg-white transition-colors">
          ← Back
        </button>
      </div>
    </div>
  )
}
