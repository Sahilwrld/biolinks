import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { APP } from '../../data/config'
import { auth } from '../../lib/api'

export default function OTPVerify() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const email     = location.state?.email || 'your email'
  const isNew     = location.state?.isNew || false

  const [otp,     setOtp]     = useState(['','','','','',''])
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [resent,  setResent]  = useState(false)
  const inputs = useRef([])

  // Auto-focus first input
  useEffect(() => { inputs.current[0]?.focus() }, [])

  const handleInput = (i, v) => {
    const val = v.replace(/\D/g,'').slice(0,1)
    const next = [...otp]
    next[i] = val
    setOtp(next)
    setError('')
    if (val && i < 5) inputs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6)
    const next  = [...otp]
    text.split('').forEach((c, i) => { next[i] = c })
    setOtp(next)
    inputs.current[Math.min(text.length, 5)]?.focus()
  }

  const handleVerify = async () => {
    const code = otp.join('')
    if (code.length < 6) { setError('Enter the full 6-digit code.'); return }
    setLoading(true)
    try {
      const { token, user, isNew: newUser } = await auth.verifyOTP(email, code)
      auth.saveToken(token)
      const pendingThemeId = sessionStorage.getItem('pending_theme_id')
      if (pendingThemeId) {
        sessionStorage.removeItem('pending_theme_id')
        navigate(`/start?themeId=${pendingThemeId}`)
      } else if (newUser || !user.handle) {
        navigate('/start')
      } else {
        navigate('/dashboard')
      }
    } catch (err) {
      setError(err.message || 'Invalid or expired code.')
      setOtp(['','','','','',''])
      inputs.current[0]?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    try {
      await auth.sendOTP(email)
      setResent(true)
      setTimeout(() => setResent(false), 30000)
    } catch {
      setError('Could not resend code. Try again.')
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5">
      <motion.div
        initial={{ opacity:0, y:24 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.5, ease:[0.25,0.46,0.45,0.94] }}
        className="w-full max-w-[380px] text-center"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-3xl">📨</div>
        </div>

        <h1 className="text-2xl font-black tracking-tight text-gray-900 mb-2">Check your inbox</h1>
        <p className="text-gray-400 text-sm mb-1">We sent a 6-digit code to</p>
        <p className="font-semibold text-gray-700 text-sm mb-8">{email}</p>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {/* OTP inputs */}
        <div className="flex gap-2 justify-center mb-6" onPaste={handlePaste}>
          {otp.map((v, i) => (
            <input
              key={i}
              ref={el => inputs.current[i] = el}
              value={v}
              onChange={e => handleInput(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className="w-12 h-14 text-center text-xl font-black border-2 border-gray-200 rounded-xl bg-white outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
              inputMode="numeric"
              maxLength={1}
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={loading || otp.join('').length < 6}
          className="w-full btn-gradient text-white font-bold py-3.5 rounded-xl border-none cursor-pointer text-sm disabled:opacity-50 mb-4"
        >
          {loading ? 'Verifying…' : 'Verify & continue →'}
        </button>

        <p className="text-[0.8rem] text-gray-400">
          Didn't receive it?{' '}
          {resent ? (
            <span className="text-green-600 font-semibold">Sent! Check spam too.</span>
          ) : (
            <button
              onClick={handleResend}
              className="text-indigo-600 font-semibold bg-transparent border-none cursor-pointer hover:underline text-[0.8rem]"
            >
              Resend code
            </button>
          )}
        </p>

        <div className="mt-6">
          <Link to="/auth/login" className="text-[0.78rem] text-gray-400 hover:text-gray-600 no-underline">
            ← Use a different email
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
