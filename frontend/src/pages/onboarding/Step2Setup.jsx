import { useState } from 'react'
import { PLANS } from '../../data/config'
import PhoneMockup from '../../components/ui/PhoneMockup'

export default function Step2Setup({ data, goNext, goBack }) {
  const [name,   setName]   = useState(data.name || '')
  const [handle, setHandle] = useState(data.handle || '')
  const [bio,    setBio]    = useState(data.bio || '')
  const [planId, setPlanId] = useState(data.planId || 'standard')
  const [yearly, setYearly] = useState(data.yearly ?? true)
  const [errors, setErrors] = useState({})

  const plan = PLANS[planId]
  const price = yearly ? plan.yearlyPrice : plan.price

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Display name is required.'
    if (!handle.trim()) e.handle = 'Handle is required.'
    else if (!/^[a-z0-9_.-]+$/i.test(handle)) e.handle = 'Only letters, numbers, _ . - allowed.'
    return e
  }

  const handleNext = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    goNext({ name: name.trim(), handle: handle.trim().toLowerCase(), bio: bio.trim(), planId, yearly })
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="text-center mb-10">
        <div className="text-[0.75rem] font-bold text-gray-400 uppercase tracking-widest mb-2">Step 2 of 4</div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 mb-2">Set up your profile</h1>
        <p className="text-gray-500 text-sm">Choose your name, handle, and plan.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left – form */}
        <div className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label className="block text-[0.82rem] font-semibold text-gray-700 mb-1.5">Display Name *</label>
            <input
              value={name}
              onChange={e => { setName(e.target.value); setErrors(er => ({ ...er, name: '' })) }}
              placeholder="e.g. Dr. Jane Smith"
              className="input"
            />
            {errors.name && <p className="text-red-500 text-[0.75rem] mt-1">{errors.name}</p>}
          </div>

          {/* Handle */}
          <div>
            <label className="block text-[0.82rem] font-semibold text-gray-700 mb-1.5">Your Link Handle *</label>
            <div className="flex items-center gap-0 border border-gray-200 rounded-xl overflow-hidden focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
              <span className="bg-gray-50 px-3 py-3 text-sm text-gray-400 font-medium border-r border-gray-200 flex-shrink-0">
                biolinks.io/
              </span>
              <input
                value={handle}
                onChange={e => { setHandle(e.target.value); setErrors(er => ({ ...er, handle: '' })) }}
                placeholder="yourname"
                className="flex-1 px-3 py-3 border-none bg-white text-sm text-gray-900 outline-none"
              />
            </div>
            {errors.handle && <p className="text-red-500 text-[0.75rem] mt-1">{errors.handle}</p>}
            {handle && !errors.handle && (
              <p className="text-green-600 text-[0.75rem] mt-1">✓ biolinks.io/{handle}</p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label className="block text-[0.82rem] font-semibold text-gray-700 mb-1.5">Short Bio <span className="text-gray-400 font-normal">(optional)</span></label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Creator · Educator · Professional"
              rows={2}
              maxLength={120}
              className="input resize-none"
            />
            <p className="text-[0.72rem] text-gray-400 text-right">{bio.length}/120</p>
          </div>

          {/* Plan selection */}
          <div>
            <label className="block text-[0.82rem] font-semibold text-gray-700 mb-3">Choose your plan</label>

            {/* Yearly toggle */}
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setYearly(y => !y)}
                className={`relative w-10 h-5 rounded-full transition-colors border-none cursor-pointer ${yearly ? 'bg-gray-900' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${yearly ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
              <span className="text-[0.8rem] text-gray-600">
                Yearly billing <span className="text-green-600 font-semibold">(save 25%)</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {Object.values(PLANS).map(p => {
                const pPrice = yearly ? p.yearlyPrice : p.price
                const isSelected = planId === p.id
                return (
                  <button
                    key={p.id}
                    onClick={() => setPlanId(p.id)}
                    className={`flex items-start gap-4 p-4 rounded-2xl border-2 text-left cursor-pointer transition-all bg-white ${
                      isSelected ? 'border-indigo-500 shadow-md shadow-indigo-100' : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${
                      isSelected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-bold text-sm text-gray-900">{p.name}</span>
                        {p.badge && <span className="bg-pink-100 text-pink-600 text-[0.65rem] font-bold px-2 py-0.5 rounded-full">{p.badge}</span>}
                      </div>
                      <div className="text-[0.8rem] text-gray-500 italic mb-1">{p.tagline}</div>
                      <div className="text-[0.78rem] text-gray-600 leading-relaxed">
                        {p.features.slice(0, 3).join(' · ')}
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <div className="font-black text-lg text-gray-900">${pPrice}</div>
                      <div className="text-[0.65rem] text-gray-400">/mo</div>
                      <div className="text-[0.65rem] text-green-600 font-semibold mt-0.5">7 days free</div>
                    </div>
                  </button>
                )
              })}
            </div>

            <p className="text-[0.72rem] text-gray-400 mt-2 text-center">
              Free for {plan.trialDays} days · 7-day cashback guarantee · Cancel anytime
            </p>
          </div>
        </div>

        {/* Right – live preview */}
        <div className="flex flex-col items-center gap-4 sticky top-24">
          <div className="text-[0.78rem] font-semibold text-gray-400 uppercase tracking-wider">Live Preview</div>
          <PhoneMockup
            theme={data.theme}
            name={name || 'Your Name'}
            handle={handle ? `@${handle}` : '@yourhandle'}
            bio={bio || 'Your bio goes here'}
            links={['🔗 My Main Link', '📱 Follow Me', '⭐ Featured']}
            size="lg"
            animated={true}
            showIcons={true}
          />
          <div className="text-[0.72rem] text-gray-400 text-center">
            Theme: <span className="font-semibold text-gray-700">{data.theme?.name}</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="flex gap-4 mt-10 justify-between">
        <button onClick={goBack} className="px-6 py-3 rounded-full border border-gray-200 text-sm font-medium text-gray-600 cursor-pointer hover:border-gray-400 bg-white transition-colors">
          ← Back
        </button>
        <button onClick={handleNext} className="btn-gradient text-white font-bold px-10 py-3 rounded-full border-none cursor-pointer text-sm">
          Continue to Add Links →
        </button>
      </div>
    </div>
  )
}
