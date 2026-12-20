import { useState } from 'react'
import Icon from './Icon.jsx'

const navigation = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['products', 'Products'],
  ['fragrance-spa', 'Fragrance & Spa'],
  ['automotive', 'Automotive'],
  // ['contract', 'Contract Mfg'],
  ['contact', 'Contact'],
]

const paths = {
  home: '/',
  about: '/about',
  products: '/products',
  'fragrance-spa': '/fragrance-spa',
  automotive: '/automotive',
  contract: '/contract',
  contact: '/contact',
}

export function routeFromPath(pathname) {
  return Object.keys(paths).find((key) => paths[key] === pathname.replace(/\/$/, '') || paths[key] === pathname) || 'home'
}

export function SiteLayout({
  page,
  children,
  quoteCount,
  onNavigate,
  onOpenQuotes,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewMode, setPreviewMode] = useState('desktop')
  const isDark = page === 'automotive'

  const navigate = (nextPage) => {
    setMenuOpen(false)
    onNavigate(nextPage)
  }

  return (
    <>
      {/* <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/25 bg-slate-950 px-4 py-2 text-xs text-slate-200">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <strong className="text-white">Ujjaini Chemicals</strong>
          <span className="hidden text-slate-400 sm:inline">• Live Website Blueprint</span>
        </div>
        <div aria-label="Viewport preview switcher" className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-900 p-1" role="group">
          {['desktop', 'mobile'].map((mode) => (
            <button
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold capitalize transition-all ${previewMode === mode ? 'bg-gold-500 text-navy-950' : 'text-slate-300 hover:text-white'}`}
              key={mode}
              onClick={() => setPreviewMode(mode)}
              type="button"
            >
              <Icon className="h-3.5 w-3.5" name={mode === 'desktop' ? 'monitor' : 'phone'} />
              {mode} View
            </button>
          ))}
        </div>
        <span className="hidden items-center gap-2 text-[11px] text-gold-300 md:flex">
          <Icon className="h-3.5 w-3.5" /> Kimirica × Kinfill × Blueland × Gyeon Aesthetic
        </span>
      </div> */}

      <div className={previewMode === 'mobile' ? 'stage-mobile' : ''}>
        <div className={`site-viewport ${previewMode === 'mobile' ? 'mode-mobile' : 'mode-desktop'}`}>
          {/* <div className="bg-navy-950 px-4 py-2 text-center text-xs tracking-wide text-gold-300">
            <strong>ISO 9001:2015 CERTIFIED MANUFACTURER</strong>
            <span className="mx-2 text-gold-500/50">|</span>
            60+ Signature Fragrances & Institutional B2B Supply Across Hospitality, Healthcare, Commercial & Automotive Sectors
          </div> */}
          <header className={`sticky top-[0px] z-40 border-b backdrop-blur-md transition-colors ${isDark ? 'border-gold-500/20 bg-slate-950/95 text-white' : 'border-navy-900/10 bg-white/95 text-navy-900'}`}>
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <button className="flex items-center gap-3 text-left" onClick={() => navigate('home')} type="button">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-900 font-serif-display text-lg font-bold text-gold-300">UC</span>
                <span>
                  <span className={`block font-serif-display text-lg font-bold tracking-wider leading-none ${isDark ? 'text-white' : 'text-navy-900'}`}>UJJAINI</span>
                  <span className="mt-1 block text-[10px] font-semibold tracking-[0.26em] text-gold-600">CHEMICALS</span>
                </span>
              </button>
              <nav aria-label="Primary Navigation" className="dt-nav hidden items-center gap-1 lg:flex">
                {navigation.map(([id, label]) => (
                  <button
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${page === id ? 'bg-gold-500/20 text-gold-600' : isDark ? 'text-slate-300 hover:text-gold-300' : 'text-navy-900/80 hover:bg-navy-900/5'}`}
                    key={id}
                    onClick={() => navigate(id)}
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <button className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${isDark ? 'border-white/25 text-white hover:border-gold-500' : 'border-navy-900/15 text-navy-900 hover:border-gold-500'}`} onClick={onOpenQuotes} type="button">
                  <Icon name="cart" />
                  <span className="dt-hide-mobile">Quote List</span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[11px] font-bold text-navy-950">{quoteCount}</span>
                </button>
                <button className="dt-mobile-only rounded-lg p-2 text-navy-900 lg:hidden" onClick={() => setMenuOpen((open) => !open)} type="button" aria-label="Toggle menu">
                  <Icon className="h-6 w-6" name={menuOpen ? 'close' : 'menu'} />
                </button>
              </div>
            </div>
            {menuOpen && (
              <nav aria-label="Mobile navigation" className="border-t border-navy-900/10 bg-white px-4 py-3 lg:hidden">
                {navigation.map(([id, label]) => (
                  <button className="block w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium text-navy-900 hover:bg-stonewarm" key={id} onClick={() => navigate(id)} type="button">{label}</button>
                ))}
              </nav>
            )}
          </header>

          <main>{children}</main>
          <footer className="border-t border-gold-500/20 bg-navy-950 py-14 text-slate-300">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
              <div>
                <div className="font-serif-display text-base font-bold tracking-wider text-white">UJJAINI CHEMICALS</div>
                <div className="mt-1 text-[10px] tracking-[0.2em] text-gold-400">ISO 9001:2015 CERTIFIED</div>
                <p className="mt-4 text-xs leading-relaxed text-slate-400">Beyond Products — A Commitment to Excellence. Manufacturer & Supplier of Unique Housekeeping, Fragrance, Personal Care & Automotive Care Solutions.</p>
              </div>
              <div>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-400">Navigation</h2>
                {navigation.slice(0, 4).map(([id, label]) => <button className="mb-2 block text-xs hover:text-white" key={id} onClick={() => navigate(id)} type="button">{label}</button>)}
              </div>
              <div>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-400">Product Ranges</h2>
                {navigation.slice(3, 6).map(([id, label]) => <button className="mb-2 block text-xs hover:text-white" key={id} onClick={() => navigate(id)} type="button">{label}</button>)}
              </div>
              <div>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-400">Contact</h2>
                <p className="text-xs leading-relaxed text-slate-400">Hatkeshwar Vihar, Daudkhedi, Ujjain (MP)</p>
                <a className="mt-2 block text-xs" href="tel:+919589676667">+91 95896 76667 / +91 74899 53107</a>
                <a className="mt-1 block text-xs" href="mailto:ujjainichemicals@gmail.com">ujjainichemicals@gmail.com</a>
              </div>
            </div>
            <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 px-4 pt-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
              <span>© 2026 Ujjaini Chemicals. All rights reserved.</span>
              <span>Hygiene • Fragrance • Performance</span>
            </div>
          </footer>
        </div>
      </div>
      <a aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-xl transition-transform hover:scale-105" href="https://wa.me/919589676667?text=Hi%20Ujjaini%20Chemicals%2C%20I%20would%20like%20to%20enquire%20about%20your%20Unique%20products." rel="noreferrer" target="_blank">
        <Icon name="message" /> <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  )
}

export { paths }
