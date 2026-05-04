import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { APP } from '../../data/config'

// Confetti particle
function Confetti() {
  const colors = ['#ff6b35','#e91e8c','#9b59b6','#3b82f6','#22c55e','#fbbf24']
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    x: Math.random() * 100,
    delay: Math.random() * 1.2,
    duration: 2 + Math.random() * 2,
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: -20,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            rotate: p.rotate,
          }}
          animate={{ y: '110vh', rotate: p.rotate + 720 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

function saveProfile(data) {
  const handle = data.handle || data.name?.toLowerCase().replace(/\s+/g, '') || 'user'
  const profile = {
    name:    data.name    || '',
    handle,
    bio:     data.bio     || '',
    email:   data.email   || '',
    planId:  data.planId  || 'standard',
    yearly:  data.yearly  || false,
    theme:   data.theme   || null,
    links:   (data.links  || []).map(l => ({ ...l, active: true })),
    socials: data.socials || [],
    avatar:  data.avatar  || null,
    settings: {
      emailCapture: { enabled: false, title: 'Join my newsletter', placeholder: 'Enter your email', btnText: 'Subscribe' },
      booking:      { enabled: false },
    },
  }
  try { localStorage.setItem(`profile_${handle}`, JSON.stringify(profile)) } catch {}
  return handle
}

export default function Step5Success({ data }) {
  const navigate   = useNavigate()
  const [copied, setCopied] = useState(false)
  const [showConfetti, setShowConfetti] = useState(true)

  const username  = data.handle || data.name?.toLowerCase().replace(/\s+/g, '') || 'user'
  const publicUrl = `${window.location.origin}/u/${username}`

  useEffect(() => {
    saveProfile(data)
    const t = setTimeout(() => setShowConfetti(false), 4000)
    return () => clearTimeout(t)
  }, [])

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <>
      {showConfetti && <Confetti />}

      <div className="min-h-screen flex flex-col items-center justify-center px-5 py-16 text-center">
        {/* Checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-4xl mb-6 shadow-xl shadow-green-200"
        >
          ✓
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-3">
            Your bio link is live. 🎉
          </h1>
          <p className="text-gray-500 text-[1rem] max-w-sm mx-auto mb-8 leading-relaxed">
            Add this link to your Instagram bio, TikTok description, X profile, and anywhere your audience finds you.
          </p>

          {/* URL display + copy */}
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 max-w-sm mx-auto mb-6">
            <div className="flex-1 text-left">
              <div className="text-[0.7rem] text-gray-400 font-medium mb-0.5">Your public link</div>
              <div className="font-black text-gray-900 text-[1.05rem] tracking-tight">{publicUrl}</div>
            </div>
            <button
              onClick={handleCopy}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-[0.8rem] font-bold border-none cursor-pointer transition-all ${
                copied
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-900 text-white hover:bg-gray-700'
              }`}
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>

          {/* Where to add it */}
          <div className="flex gap-3 justify-center flex-wrap mb-10">
            {[
              { icon:'📸', label:'Instagram' },
              { icon:'♪',  label:'TikTok' },
              { icon:'𝕏',  label:'X / Twitter' },
              { icon:'▶️', label:'YouTube' },
              { icon:'💼', label:'LinkedIn' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-full px-3.5 py-2 text-[0.78rem] font-medium text-gray-600 shadow-sm">
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Plan summary */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 max-w-sm mx-auto mb-8 text-left">
            <div className="text-[0.72rem] text-gray-400 font-semibold uppercase tracking-wider mb-2">Your Plan</div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-gray-900 text-sm">{APP.name} {data.planId === 'creator' ? 'Creator Pro' : 'Standard'}</div>
                <div className="text-[0.75rem] text-green-600 font-semibold">Free for 7 days</div>
              </div>
              <div className="text-right">
                <div className="font-black text-gray-900">${data.planId === 'creator' ? (data.yearly ? '6.49' : '8.59') : (data.yearly ? '3.49' : '4.59')}</div>
                <div className="text-[0.65rem] text-gray-400">/mo after trial</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-gradient text-white font-bold px-8 py-3.5 rounded-full border-none cursor-pointer text-sm"
            >
              Go to Dashboard →
            </button>
            <a
              href={`/u/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-gray-200 text-sm font-medium text-gray-600 cursor-pointer hover:border-gray-400 bg-white transition-colors no-underline text-center"
            >
              View my page →
            </a>
          </div>
        </motion.div>
      </div>
    </>
  )
}
