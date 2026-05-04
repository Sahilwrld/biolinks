import { APP, POLICY } from '../../data/config'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-8 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Nav links */}
        <div className="flex gap-5 justify-center flex-wrap mb-5">
          {['Features', 'Themes', 'Pricing', 'Blog', 'Help Center', 'Terms of Use', 'Privacy Policy', 'Contact'].map(l => (
            <a key={l} href="#" className="text-[0.8rem] text-gray-400 hover:text-gray-700 transition-colors no-underline">
              {l}
            </a>
          ))}
        </div>

        {/* Social icons — X only */}
        <div className="flex gap-3 justify-center mb-6">
          <a
            href="https://www.x.com/biolinks"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-sm hover:border-gray-400 transition-colors no-underline text-gray-600"
            aria-label="X / Twitter"
          >
            𝕏
          </a>
          <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white font-black text-[0.55rem]">
            LF
          </div>
        </div>

        {/* Policy note */}
        <p className="text-center text-[0.72rem] text-gray-400 max-w-xl mx-auto mb-4 leading-relaxed">
          {POLICY.refundNote}
        </p>

        <p className="text-center text-[0.75rem] text-gray-300">
          © {new Date().getFullYear()} {APP.name} · Built for professionals, by professionals.
        </p>
      </div>
    </footer>
  )
}
