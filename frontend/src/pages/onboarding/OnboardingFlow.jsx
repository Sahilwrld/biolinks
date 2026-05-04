import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { THEMES } from '../../data/themes'
import { PLANS } from '../../data/config'

function getAllThemes() {
  try {
    const adminThemes = JSON.parse(localStorage.getItem('admin_custom_themes') || '[]')
      .map(t => ({ ...t, premium: true, premiumPrice: t.premiumPrice ?? 2.99 }))
    const email = sessionStorage.getItem('user_email') || 'guest'
    const customThemes = JSON.parse(localStorage.getItem(`custom_themes_${email}`) || '[]')
    return [...THEMES, ...adminThemes, ...customThemes]
  } catch { return THEMES }
}
import Step1Theme    from './Step1Theme'
import Step2Setup    from './Step2Setup'
import Step3Links    from './Step3Links'
import Step4Checkout from './Step4Checkout'
import Step5Success  from './Step5Success'

const STEPS = ['Theme', 'Setup', 'Links', 'Checkout', 'Done']

const slide = {
  initial: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  animate: { opacity: 1, x: 0 },
  exit:    (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
}

export default function OnboardingFlow() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [dir,  setDir]  = useState(1)

  // Shared onboarding state — passed down to all steps
  const [data, setData] = useState({
    theme:   getAllThemes().find(t => t.id === params.get('themeId')) || THEMES[0],
    planId:  params.get('planId') || 'standard',
    name:    params.get('name') || '',
    handle:  '',
    bio:     '',
    socials: [],   // [{ platformId, value }]
    links:   [],   // [{ id, label, url, icon }]
    email:   '',
    yearly:  true,
  })

  const plan = PLANS[data.planId] || PLANS.standard

  const goNext = (patch = {}) => {
    setData(d => ({ ...d, ...patch }))
    setDir(1)
    setStep(s => Math.min(s + 1, STEPS.length - 1))
  }
  const goBack = () => {
    setDir(-1)
    setStep(s => Math.max(s - 1, 0))
  }

  const stepProps = { data, setData, plan, goNext, goBack }

  const stepComponents = [
    <Step1Theme    key="s1" {...stepProps} />,
    <Step2Setup    key="s2" {...stepProps} />,
    <Step3Links    key="s3" {...stepProps} />,
    <Step4Checkout key="s4" {...stepProps} />,
    <Step5Success  key="s5" {...stepProps} />,
  ]

  const isLast = step === STEPS.length - 1

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ── Progress bar + steps ── */}
      {!isLast && (
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100">
          <div className="max-w-2xl mx-auto px-5 py-3 flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 bg-transparent border-none cursor-pointer"
            >
              <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center text-white font-black text-[0.55rem]">BL</div>
              <span className="font-bold text-sm text-gray-900">biolinks</span>
            </button>

            {/* Step pills */}
            <div className="flex items-center gap-1.5">
              {STEPS.slice(0, -1).map((label, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className={`flex items-center justify-center w-6 h-6 rounded-full text-[0.65rem] font-bold transition-all ${
                    i < step  ? 'bg-green-500 text-white' :
                    i === step ? 'bg-gray-900 text-white' :
                                 'bg-gray-100 text-gray-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-[0.7rem] font-medium hidden sm:inline ${i === step ? 'text-gray-900' : 'text-gray-400'}`}>
                    {label}
                  </span>
                  {i < STEPS.length - 2 && <div className="w-5 h-px bg-gray-200 mx-0.5 hidden sm:block" />}
                </div>
              ))}
            </div>

            {/* Trial note */}
            <div className="text-[0.7rem] text-gray-400 hidden sm:block">Free for 7 days</div>
          </div>

          {/* Progress line */}
          <div className="h-0.5 bg-gray-100">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-500"
              style={{ width: `${((step) / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Step content ── */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={slide}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={slide.transition}
            className="h-full"
          >
            {stepComponents[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
