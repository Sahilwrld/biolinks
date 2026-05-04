import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { APP } from '../../data/config'

export default function ForgotPassword() {
  const navigate  = useNavigate()
  const [email,   setEmail]   = useState('')
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) { setError('Enter a valid email address.'); return }
    setLoading(true)
    // ── AUTH INTEGRATION POINT ─────────────────────────────────────────
    // Send magic link / password reset:
    //   await fetch('/api/auth/forgot', { method:'POST', body: JSON.stringify({ email }) })
    // ──────────────────────────────────────────────────────────────────
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5">
      <motion.div
        initial={{ opacity:0, y:24 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5, ease:[0.25,0.46,0.45,0.94] }}
        className="w-full max-w-[380px]"
      >
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center text-white font-black text-[0.65rem]">BL</div>
            <span className="font-bold text-gray-900 text-lg">{APP.name}</span>
          </Link>
        </div>

        {!sent ? (
          <>
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl">🔑</div>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900 text-center mb-2">Trouble logging in?</h1>
            <p className="text-gray-400 text-sm text-center mb-8">
              Enter your email and we'll send you a magic login link — no password needed.
            </p>

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-[0.8rem] font-semibold text-gray-600 mb-1.5">Your email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  placeholder="you@example.com"
                  className="input"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-gradient text-white font-bold py-3 rounded-xl border-none cursor-pointer text-sm disabled:opacity-60"
              >
                {loading ? 'Sending link…' : 'Send me a login link →'}
              </button>
            </form>

            <div className="flex items-center justify-center gap-1 mt-6 text-[0.82rem]">
              <span className="text-gray-400">Remember your password?</span>
              <Link to="/auth/login" className="font-semibold text-indigo-600 no-underline hover:underline">Log in</Link>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity:0, scale:0.95 }}
            animate={{ opacity:1, scale:1 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-4xl">📬</div>
            </div>
            <h2 className="text-2xl font-black tracking-tight text-gray-900 mb-3">Check your inbox</h2>
            <p className="text-gray-400 text-sm mb-2">We sent a login link to</p>
            <p className="font-bold text-gray-800 mb-6">{email}</p>
            <p className="text-[0.82rem] text-gray-400 leading-relaxed mb-8">
              Click the link in the email to log in instantly. The link expires in 15 minutes. Check your spam folder if you don't see it.
            </p>
            <button
              onClick={() => setSent(false)}
              className="text-[0.82rem] text-indigo-600 font-semibold bg-transparent border-none cursor-pointer hover:underline"
            >
              Try a different email
            </button>
            <div className="mt-4">
              <Link to="/" className="text-[0.78rem] text-gray-400 hover:text-gray-600 no-underline">
                ← Back to home
              </Link>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
