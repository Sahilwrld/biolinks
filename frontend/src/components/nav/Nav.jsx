import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { APP } from '../../data/config'

export default function Nav({ dark = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const base = dark
    ? 'text-white'
    : scrolled ? 'text-gray-900' : 'text-gray-900'

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm'
          : dark
          ? 'bg-transparent'
          : 'bg-white/80 backdrop-blur-xl'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-[60px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-black text-xs leading-none">
            BL
          </div>
          <span className={`font-bold text-[1.05rem] ${dark && !scrolled ? 'text-white' : 'text-gray-900'}`}>
            {APP.name}
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { label: 'Features', href: '/#features' },
            { label: 'Themes',   href: '/#themes' },
            { label: 'Pricing',  href: '/#pricing' },
            { label: 'FAQ',      href: '/#faq' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={`text-[0.88rem] font-medium transition-colors no-underline ${
                dark && !scrolled
                  ? 'text-white/70 hover:text-white'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <Link
            to="/auth/login"
            className={`hidden md:inline text-[0.88rem] font-medium px-3 py-2 transition-colors no-underline ${
              dark && !scrolled ? 'text-white/70 hover:text-white' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Log in
          </Link>
          <button
            onClick={() => navigate('/start')}
            className="btn-gradient text-white text-[0.85rem] font-bold px-4 py-2 rounded-full border-none cursor-pointer"
          >
            Start Free Trial
          </button>
        </div>
      </div>
    </nav>
  )
}
