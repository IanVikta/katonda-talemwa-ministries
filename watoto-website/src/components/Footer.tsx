import { useState } from 'react'
import { Link } from 'react-router-dom'
import MaterialIcon from './ui/MaterialIcon'
import logo from '../assets/logo.png'
import gcfLogo from '../assets/GCF-Square-500x500-1.png'
import fgcLogo from '../assets/FGC.png'
import api from '../services/api'

export function UnifiedFooter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.trim()) {
      setStatus('error')
      setMessage('Please enter your email address.')
      setTimeout(() => setStatus('idle'), 4000)
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      setTimeout(() => setStatus('idle'), 4000)
      return
    }

    setLoading(true)
    setStatus('idle')

    const res = await api.subscribeNewsletter(email)
    setLoading(false)

    if (res.success) {
      setStatus('success')
      setMessage('Subscribed!')
      setEmail('')
      setTimeout(() => setStatus('idle'), 4000)
    } else {
      setStatus('error')
      setMessage(res.error || 'Failed to subscribe')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <footer className="bg-[#080B11] text-pure-white/60 pt-16 pb-10 font-body relative">

      <div className="max-w-(--spacing-container-max) mx-auto px-6 md:px-margin-desktop">

        {/* Horizontal Centered Newsletter Banner (Middle Row layout) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pb-10 mb-12 border-b border-pure-white/5 text-center md:text-left">
          <span className="text-xs font-headline font-bold uppercase tracking-wider text-pure-white shrink-0">
            Subscribe to our newsletter
          </span>
          <form
            onSubmit={handleSubscribe}
            noValidate
            className={`flex items-center bg-pure-white/5 rounded-full p-1 border transition-all duration-300 w-full max-w-sm ${status === 'error'
              ? 'border-red-500/80 ring-2 ring-red-500/20'
              : 'border-pure-white/10 focus-within:border-vibrant-green/50 focus-within:ring-2 focus-within:ring-vibrant-green/10'
              }`}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status === 'error') setStatus('idle')
              }}
              placeholder={status === 'success' ? message : 'Your email address'}
              disabled={loading || status === 'success'}
              className="bg-transparent px-4 py-2 text-xs outline-none w-full text-pure-white placeholder-pure-white/30 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || status === 'success'}
              className="bg-vibrant-green hover:bg-vibrant-green/90 text-pure-white font-headline text-xxs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full active:scale-95 transition-all cursor-pointer shrink-0 shadow-md disabled:opacity-50"
            >
              {loading ? '...' : status === 'success' ? 'Joined!' : 'Join'}
            </button>
          </form>
          {status === 'error' && (
            <span className="text-xs text-red-400 font-medium">{message}</span>
          )}
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-pure-white/5">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="flex items-center hover:opacity-90 transition-opacity shrink-0 inline-block border-none outline-none focus:outline-none focus:ring-0"
            >
              <img
                src={logo}
                alt="Katonda Talemwa Ministries"
                className="h-12 w-auto object-contain border-none outline-none focus:outline-none focus:ring-0 select-none"
              />
            </Link>

            <p className="text-xs leading-relaxed text-pure-white/50 font-light">
              Putting the Father&apos;s Love in Action: Katonda Talemwa Ministries (KTM) is dedicated to creating long-term, Christ-centered solutions for orphaned children, vulnerable youth, and families across Uganda.
            </p>

            {/* Partners */}
            <div className="pt-2 space-y-3">
              <h4 className="font-headline font-bold text-xs uppercase tracking-widest text-pure-white">
                Partners
              </h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://thegc.org/ca/projects/katonda-talemwa-ministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GCF Canada - Katonda Talemwa Ministries project (opens in a new tab)"
                  className="inline-block rounded-md overflow-hidden hover:opacity-90 hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={gcfLogo}
                    alt="GCF Canada - Partner of Katonda Talemwa Ministries"
                    className="h-16 w-16 object-contain select-none"
                  />
                </a>
                <a
                  href="https://thegc.org/us/projects/katonda-talemwa-ministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FGC USA - Katonda Talemwa Ministries project (opens in a new tab)"
                  className="inline-block rounded-md overflow-hidden hover:opacity-90 hover:scale-105 transition-all duration-300"
                >
                  <img
                    src={fgcLogo}
                    alt="FGC USA - Partner of Katonda Talemwa Ministries"
                    className="h-16 w-16 object-contain select-none"
                  />
                </a>
              </div>
            </div>

            {/* <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-pure-white/5 border border-pure-white/10 text-xs text-pure-white/70">
                <MaterialIcon name="verified" className="text-vibrant-green text-sm shrink-0" />
                <span>NGO Permit No: <strong className="font-mono text-pure-white font-semibold tracking-wider">INDR182527597NB</strong></span>
              </span>
            </div> */}
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-headline font-bold text-xs uppercase tracking-widest text-pure-white border-b border-pure-white/10 pb-3">
              Our Programs
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Katonda Talemwa Ministries', to: '/katonda-villages' },
                { label: "Emmanuel Baby's Home", to: '/emmanuel-baby-home' },
                { label: 'Kate Clinic', to: '/kate-clinic' },
                { label: 'The Esther Mission', to: '/keep-a-girl' },
                { label: 'Katonda Talemwa Church', to: '/katonda-church' },
                { label: 'Photo Gallery', to: '/gallery' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-vibrant-green hover:translate-x-1.5 transition-all duration-300 block py-0.5 font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved Column */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-headline font-bold text-xs uppercase tracking-widest text-pure-white border-b border-pure-white/10 pb-3">
              Get Involved
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Sponsor a Child', to: '/sponsor' },
                { label: 'Donate Today', to: '/donate' },
                // { label: 'Volunteer / Go', to: '/volunteer' },
                // { label: 'Exchange Program', to: '/exchange-program' },
                // { label: 'Pray With Us', to: '/pray-with-us' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-vibrant-green hover:translate-x-1.5 transition-all duration-300 block py-0.5 font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="font-headline font-bold text-xs uppercase tracking-widest text-pure-white border-b border-pure-white/10 pb-3">
              Contact Info
            </h4>
            <ul className="space-y-3.5 text-xs font-light">
              <li className="flex gap-3 items-start">
                <MaterialIcon name="place" className="text-vibrant-green text-base mt-0.5 shrink-0" />
                <span className="leading-relaxed text-pure-white/70">
                  Kyasenya, Lwengo<br />
                  P. O. Box 222344 Masaka, Uganda
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <MaterialIcon name="email" className="text-vibrant-green text-base shrink-0" />
                <a href="mailto:katondatalemwaministries@gmail.com" className="hover:text-vibrant-green transition-colors text-pure-white/70">
                  katondatalemwaministries@gmail.com
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <MaterialIcon name="phone" className="text-vibrant-green text-base shrink-0" />
                <a href="tel:+256705118356" className="hover:text-vibrant-green transition-colors text-pure-white/70">
                  +256 705 118 356
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <MaterialIcon name="badge" className="text-vibrant-green text-base shrink-0" />
                <span className="text-pure-white/70">
                  NGO Permit No: <strong className="text-pure-white font-mono font-medium tracking-wide">INDR182527597NB</strong>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-light text-pure-white/40">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-center md:text-left">
            <span>© 2026 Katonda Talemwa Ministries. All rights reserved.</span>
            {/* <span className="hidden md:inline text-pure-white/20">•</span> */}
            {/* <span className="text-pure-white/60">
              Permit No: <span className="font-mono text-pure-white/80 font-medium tracking-wider">INDR182527597NB</span>
            </span> */}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Inline SVG Social Icons for maximum visual crispness */}
            <div className="flex gap-4 items-center">
              <a href="https://www.facebook.com/share/1BQ3oj4wte/" aria-label="Facebook" className="hover:text-vibrant-green transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a href="https://www.tiktok.com/@katondatalemwaministries?_r=1&_t=ZS-9A0INxdtPdd" aria-label="Tiktok" className="hover:text-vibrant-green transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/katondatalemwaministries?utm_source=qr&stkn=M3A4cjVxZmo2c3dr" aria-label="Instagram" className="hover:text-vibrant-green transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0.013-3.583 0.07-4.849 0.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://youtube.com/@katondatalemwaministriesuganda?si=VJBx5YbnSEV8-gTH" aria-label="YouTube" className="hover:text-vibrant-green transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-vibrant-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-vibrant-green transition-colors">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export function FooterHome() {
  return <UnifiedFooter />
}

interface FooterProgramProps {
  highlightProgram?: string
}

export function FooterProgram({ }: FooterProgramProps) {
  return <UnifiedFooter />
}

export function FooterSponsor() {
  return <UnifiedFooter />
}
