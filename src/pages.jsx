import { useEffect, useState } from 'react'
import { essentials, fragranceMoods, getProductImage, products } from './data.js'
import Icon from './components/Icon.jsx'

const buttonGold = 'inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400'
const sectionWrap = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'

function PageTitle({ eyebrow, title, description, dark = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${dark ? 'text-white' : ''}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">{eyebrow}</span>
      <h1 className={`mt-2 font-serif-display text-4xl font-semibold sm:text-5xl ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h1>
      {description && <p className={`mt-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{description}</p>}
    </div>
  )
}

function ProductCard({ product, onDetails, onAdd }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-navy-900/10 bg-white transition-all hover:border-gold-500/60 hover:shadow-lg">
      <div>
        <div className="relative flex h-52 items-center justify-center bg-ivory p-5" style={{ backgroundColor: `${product.color}15` }}>
          <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-navy-900 shadow-sm">{product.badge}</span>
          <img alt={product.name} className="h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" src={getProductImage(product)} />
        </div>
        <div className="p-6">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">{product.category}</div>
          <h3 className="mt-1 font-serif-display text-xl font-semibold text-navy-900">{product.name}</h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">{product.description}</p>
        </div>
      </div>
      <div className="flex gap-2 px-6 pb-6">
        <button className="flex-1 rounded-full bg-navy-900 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800" onClick={() => onDetails(product)} type="button">View Specs & Dilution</button>
        <button className="rounded-full border border-gold-500 px-4 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-gold-500" onClick={() => onAdd(product)} type="button">+ Quote</button>
      </div>
    </article>
  )
}

function BottleIllustration({ product }) {
  return (
    <div className="flex h-36 items-center justify-center gap-2" aria-label={`${product.name} pack illustration`}>
      <div className="relative flex h-32 w-20 flex-col items-center justify-center rounded-b-2xl rounded-t-lg shadow-md" style={{ backgroundColor: product.color }}>
        <span className="absolute -top-2 h-3 w-8 rounded-t bg-navy-900" />
        <span className="rounded bg-white px-2 py-3 text-center font-serif-display text-[10px] font-bold text-navy-900">Unique<br /><span style={{ color: product.color }}>{product.name.replace('Unique ', '').slice(0, 15)}</span><br /><small className="text-slate-500">5L</small></span>
      </div>
      <div className="relative flex h-20 w-10 flex-col items-center justify-center rounded-b-lg rounded-t-md shadow" style={{ backgroundColor: product.color }}>
        <span className="absolute -top-1.5 h-2.5 w-5 rounded-t bg-navy-900" />
        <span className="rounded bg-white px-1 py-2 text-[7px] font-bold text-navy-900">Unique</span>
      </div>
    </div>
  )
}

function HomePage({ onNavigate, onQuickQuote }) {
  const sectors = [
    ['Hotels & Resorts', 'Memorable Experiences', 'Diffuser Oils (60+ scents), Room Fresheners, Spa Bath Amenities, Glass & Wood Polish.', 'Fragrance Solutions'],
    ['Restaurants & Cafés', 'Cleaner Spaces, Happier Guests', 'Dishwash Gel Concentrate, Multi Cleaner, Floor & Glass Cleaners, Hand Wash.', 'Housekeeping & Facility Care'],
    ['Healthcare Facilities', 'Safer Spaces, Healthier Lives', 'Disinfectant Phenyl, Toilet & Bathroom Cleaners, Germ-Defense Hand Wash.', 'Housekeeping & Facility Care'],
    ['Commercial Spaces', 'Clean Spaces, Greater Impact', 'Complete facility chemicals plus wet/dry mops, wipers, brooms & garbage bags.', 'Housekeeping Essentials'],
    ['Automotive Care', 'A Cleaner Drive', 'Snow Foam, Automobile Shampoo, Dashboard & Tyre Polish.', 'automotive'],
  ]
  const capabilities = [
    ['Superior Fragrance', '60+ long-lasting aromatic profiles'],
    ['Effective Hygiene', 'Hospital & hotel-grade sanitation'],
    ['Reliable Performance', 'Consistent batch-to-batch results'],
    ['Consistent Supply', 'Timely bulk institutional dispatch'],
    ['Tailored Solutions', 'Custom R&D & private labeling'],
    ['Trusted Quality', 'ISO 9001:2015 certified QA'],
  ]
  const [calcProduct, setCalcProduct] = useState('floor')
  const [cans, setCans] = useState(5)
  const profiles = {
    floor: ['Unique Floor Cleaner', 25, 5, '5L Mopping Buckets', 'Ready-to-use floor solution at 25 ml per 5L water'],
    multi: ['Unique Multi Cleaner', 25, 5, '5L Cleaning Buckets', 'Routine surface solution at 25 ml per 5L water'],
    phenyl: ['Unique Phenyl Floor Cleaner', 30, 5, '5L Disinfectant Buckets', 'Regular floor disinfection at 30 ml per 5L water'],
    detergent: ['Unique Liquid Detergent', 50, 0, 'Standard Wash Loads', 'Standard machine washes at 50 ml per load'],
  }
  const profile = profiles[calcProduct]
  const concentrateLitres = cans * 5
  const units = Math.floor(concentrateLitres * 1000 / profile[1])
  const yieldValue = profile[2] ? `${(units * profile[2]).toLocaleString('en-IN')} Litres` : `${units.toLocaleString('en-IN')} Loads`

  return (
    <>
      <section className="relative flex min-h-[600px] items-center overflow-hidden bg-navy-950 text-white">
        <img alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" src={getProductImage({ image: 'hero.png' })} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
        <div className={`${sectionWrap} relative w-full py-20`}>
          <div className="max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-300"><Icon /> ISO 9001:2015 Certified Manufacturer</span>
            <h1 className="mb-6 font-serif-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Excellence in Every Drop. <span className="gold-gradient-text italic">Freshness</span> in Every Space.</h1>
            <p className="mb-8 max-w-xl text-base font-light leading-relaxed text-slate-200 sm:text-lg">Manufacturer & supplier of high-performance <strong className="font-medium text-white">Unique</strong> housekeeping, fragrance, personal care, spa, and automotive care formulations—engineered for hospitality, healthcare, commercial, and detailing excellence.</p>
            <div className="flex flex-wrap gap-3.5">
              <button className={buttonGold} onClick={() => onNavigate('products')} type="button">Explore Unique Products <Icon name="arrow" /></button>
              {/* <button className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-all hover:border-gold-400 hover:text-gold-300" onClick={() => onNavigate('contract')} type="button">Contract Manufacturing</button> */}
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {[['60+', 'Signature Fragrances'], ['21+', 'Unique Formulations'], ['5', 'Core B2B Sectors']].map(([value, label]) => <div key={label}><div className="font-serif-display text-3xl font-semibold text-gold-300">{value}</div><div className="mt-0.5 text-xs text-slate-300">{label}</div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-navy-900/5 bg-white py-16">
        <div className={sectionWrap}>
          <PageTitle eyebrow="Formulated for Performance" title="Our Capabilities" />
          <div className="dt-grid-6 mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {capabilities.map(([title, detail]) => <div className="rounded-2xl border border-navy-900/5 bg-ivory p-5 text-center transition-all hover:-translate-y-1 hover:border-gold-500/40" key={title}><span className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300"><Icon /></span><h2 className="text-sm font-semibold text-navy-900">{title}</h2><p className="mt-1 text-xs text-slate-500">{detail}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className={sectionWrap}>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Tailored Institutional Hygiene</span><h2 className="mt-2 font-serif-display text-3xl font-semibold text-navy-900 sm:text-4xl">Industries We Serve</h2></div>
            <p className="max-w-md text-sm text-slate-600">Explore our curated product range for hospitality, healthcare, commercial, and automotive needs.</p>
          </div>
          <div className="dt-sectors-row grid gap-3.5 md:grid-cols-2 lg:grid-cols-5">
            {sectors.map(([title, eyebrow, copy, target]) => <button className="sector-card flex min-h-[240px] flex-col justify-end rounded-2xl border border-gold-500/20 bg-navy-900 p-6 text-left text-white transition-all hover:flex-[2]" key={title} onClick={() => target === 'automotive' ? onNavigate('automotive') : onNavigate('products', target)} type="button"><span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-gold-500/20 text-gold-300"><Icon /></span><span className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">{eyebrow}</span><span className="mt-1 font-serif-display text-xl font-semibold">{title}</span><span className="mt-2 text-xs leading-relaxed text-slate-200">{copy}</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold-300">Explore Range <Icon name="arrow" /></span></button>)}
          </div>
        </div>
      </section>

      <section className="border-y border-navy-900/5 bg-white py-16">
        <div className={`${sectionWrap} rounded-3xl border border-gold-500/25 bg-stonewarm p-8 sm:p-10`}>
          <div className="dt-grid-2 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Smart B2B Procurement Tool</span><h2 className="mt-2 font-serif-display text-3xl font-semibold text-navy-900">Dilution & Bulk Yield Calculator</h2><p className="mt-3 text-sm leading-relaxed text-slate-600">Estimate the yield from our high-efficiency institutional concentrates.</p>
              <div className="mt-6 space-y-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900">Select Concentrated Formula
                  <select className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm normal-case" onChange={(event) => setCalcProduct(event.target.value)} value={calcProduct}>
                    <option value="floor">Unique Floor Cleaner</option><option value="multi">Unique Multi Cleaner</option><option value="phenyl">Unique Phenyl — Regular Cleaning</option><option value="detergent">Unique Liquid Detergent</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900">Order Quantity: {cans} {cans === 1 ? 'Can' : 'Cans'} ({concentrateLitres} Litres)
                  <input className="mt-3 w-full accent-navy-900" max="50" min="1" onChange={(event) => setCans(Number(event.target.value))} type="range" value={cans} />
                </label>
              </div>
            </div>
            <div className="rounded-2xl border border-gold-500/30 bg-navy-900 p-7 text-white">
              <div className="text-xs font-semibold uppercase tracking-widest text-gold-400">Estimated Institutional Yield</div><div className="mt-2 font-serif-display text-4xl font-semibold text-gold-300">{yieldValue}</div><p className="mt-1 text-xs text-slate-300">{profile[4]}</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5"><div><div className="text-[11px] uppercase tracking-wider text-slate-400">Total Concentrate</div><div className="mt-0.5 text-lg font-semibold">{concentrateLitres} Litres</div></div><div><div className="text-[11px] uppercase tracking-wider text-slate-400">{profile[3]}</div><div className="mt-0.5 text-lg font-semibold text-gold-300">{units.toLocaleString('en-IN')}</div></div></div>
              <button className="mt-6 w-full rounded-full bg-gold-500 py-3 text-xs font-semibold tracking-wide text-navy-950 hover:bg-gold-400" onClick={() => onQuickQuote(profile[0], `${cans} x 5L Cans (${concentrateLitres}L)`)} type="button">+ Add This Bulk Order to Quote List</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className={`${sectionWrap} rounded-3xl border border-gold-500/30 bg-navy-900 p-8 text-white sm:p-12`}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"><div className="max-w-2xl"><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">B2B & Private Label</span><h2 className="mt-2 font-serif-display text-3xl font-semibold sm:text-4xl">Looking for Bulk Supply or Custom Formulations?</h2><p className="mt-3 text-sm leading-relaxed text-slate-300">Partner with our ISO 9001:2015 certified Ujjain facility for scalable contract manufacturing and custom solutions.</p></div><button className={buttonGold} onClick={() => onNavigate('contact')} type="button">Request a Bulk Quote <Icon name="arrow" /></button></div>
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  const advantages = [
    ['Manufacturing Excellence', 'Modern manufacturing processes ensure product consistency and performance.'],
    ['Custom Formulations', 'Tailor-made formulations designed to meet customer requirements.'],
    ['Contract Manufacturing', 'Reliable production capabilities for businesses across multiple sectors.'],
    ['Quality Assurance', 'Strict quality controls throughout manufacturing and packaging.'],
    ['Reliable Supply Chain', 'Efficient production planning and dependable delivery.'],
    ['Industry Expertise', 'Practical industry experience shapes our product development.'],
    ['Scalable Capacity', 'Flexible manufacturing capabilities support growing business demands.'],
    ['Customer-Centric', 'Focused on long-term relationships, service, and support.'],
  ]
  return (
    <>
      <section className="border-b border-navy-900/5 bg-white py-16 lg:py-24"><div className={`${sectionWrap} dt-grid-2 grid gap-12 lg:grid-cols-2 lg:items-center`}><div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">About Ujjaini Chemicals</span><h1 className="mt-3 font-serif-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">Manufacturing Excellence. Quality. Reliability.</h1><p className="mt-6 text-base leading-relaxed text-slate-600"><strong className="text-navy-900">Ujjaini Chemicals</strong> is a trusted manufacturer and supplier of unique cleaning, fragrance, personal care, and automotive care formulations for hospitality, healthcare, commercial, institutional, and automotive sectors.</p><p className="mt-4 text-base leading-relaxed text-slate-600">Driven by innovation and stringent <strong className="text-navy-900">ISO 9001:2015</strong> quality systems, we deliver dependable formulations and custom solutions that meet evolving B2B needs.</p><div className="mt-8 flex flex-wrap gap-3"><span className="rounded-full bg-navy-900/5 px-4 py-2 text-xs font-semibold text-navy-900">✓ ISO 9001:2015 Certified</span><span className="rounded-full bg-navy-900/5 px-4 py-2 text-xs font-semibold text-navy-900">⌖ Hatkeshwar Vihar, Ujjain (MP)</span></div></div><div className="rounded-3xl border border-navy-900/10 bg-stonewarm p-8"><img alt="Ujjaini Chemicals product range" className="mx-auto max-h-80 object-contain" src={getProductImage(products[2])} /><div className="mt-5 rounded-2xl border border-gold-500/30 bg-navy-900 p-5 text-white"><div className="text-xs font-semibold uppercase tracking-widest text-gold-400">Quality Assurance</div><p className="mt-1 text-xs leading-relaxed text-slate-200">Strict quality control throughout raw material testing, formulation, and institutional packaging.</p></div></div></div></section>
      <section className="bg-ivory py-20"><div className={`${sectionWrap} dt-grid-2 grid gap-8 md:grid-cols-2`}><div className="rounded-3xl border border-gold-500/30 bg-navy-900 p-8 text-white sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Our Vision</span><p className="mt-3 font-serif-display text-xl leading-relaxed sm:text-2xl">“To become a preferred manufacturing partner recognized for delivering innovative, high-quality solutions that create value for businesses and communities.”</p></div><div className="rounded-3xl border border-gold-500/30 bg-stonewarm p-8 text-navy-900 sm:p-10"><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Our Mission</span><p className="mt-3 font-serif-display text-xl leading-relaxed sm:text-2xl">“To provide dependable products through continuous innovation, superior quality systems and customer-centric manufacturing to build long-term business partnerships.”</p></div></div></section>
      <section className="bg-white py-20"><div className={sectionWrap}><PageTitle eyebrow="Trusted Solutions for a Cleaner, Healthier World" title="Why Ujjaini Chemicals?" /><div className="dt-grid-4 mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{advantages.map(([title, detail]) => <article className="rounded-2xl border border-navy-900/10 bg-ivory p-6 transition-colors hover:border-gold-500/50" key={title}><span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300"><Icon /></span><h2 className="font-semibold text-navy-900">{title}</h2><p className="mt-2 text-xs leading-relaxed text-slate-600">{detail}</p></article>)}</div></div></section>
    </>
  )
}

function ProductsPage({ category, setCategory, onDetails, onAdd }) {
  const [search, setSearch] = useState('')
  const categories = ['All Products', 'Fragrance Solutions', 'Housekeeping & Facility Care', 'Personal Care & Spa', 'Automotive Care', 'Housekeeping Essentials']
  const query = search.trim().toLowerCase()
  const visibleProducts = products.filter((product) => (category === 'All Products' || product.category === category) && (!query || `${product.name} ${product.description} ${product.category} ${product.badge}`.toLowerCase().includes(query)))
  const visibleEssentials = essentials.filter((item) => !query || `${item.name} ${item.description}`.toLowerCase().includes(query))

  return (
    <>
      <section className="border-b border-navy-900/5 bg-stonewarm py-14"><div className={sectionWrap}><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">The Unique Range</span><h1 className="mt-2 font-serif-display text-4xl font-semibold text-navy-900 sm:text-5xl">Product Catalogue</h1><p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">Filter across all 21 institutional Unique formulations and 8 Housekeeping Essentials. Inspect usage, pack sizes, and specifications.</p></div><label className="relative w-full lg:w-80"><Icon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" name="search" /><input className="w-full rounded-full border border-navy-900/15 bg-white py-3 pl-11 pr-4 text-sm text-navy-900 focus:border-gold-500 focus:outline-none" onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." type="search" value={search} /></label></div><div className="mt-8 flex flex-wrap gap-2">{categories.map((item) => <button className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${item === category ? 'bg-navy-900 text-white shadow-sm' : 'border border-navy-900/15 bg-white text-navy-900 hover:border-gold-500'}`} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}</div></div></section>
      <section className="min-h-[500px] bg-ivory py-14"><div className={sectionWrap}><div className="mb-6 flex items-center justify-between"><p className="text-xs font-medium uppercase tracking-wider text-slate-500">{category === 'Housekeeping Essentials' ? `Showing ${visibleEssentials.length} Housekeeping Essentials` : `Showing ${visibleProducts.length} of 21 Unique Formulations`}</p>{(search || category !== 'All Products') && <button className="text-xs font-semibold text-gold-600 hover:underline" onClick={() => { setSearch(''); setCategory('All Products') }} type="button">Reset Filters</button>}</div>
        {category === 'Housekeeping Essentials' ? <div className="dt-grid-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{visibleEssentials.map((item) => <article className="flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-6" key={item.name}><div><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-stonewarm text-gold-600"><Icon /></div><span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600">Housekeeping Essentials</span><h2 className="mt-1 font-serif-display text-xl font-semibold text-navy-900">{item.name}</h2><p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p></div><button className="mt-6 w-full rounded-full border border-gold-500 py-2.5 text-xs font-semibold text-navy-900 hover:bg-gold-500" onClick={() => onAdd({ name: item.name, packs: ['Bulk Institutional Pack'] }, 'Bulk Institutional Pack')} type="button">+ Add to Bulk Quote</button></article>)}</div> : visibleProducts.length ? <div className="dt-grid-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{visibleProducts.map((product) => <ProductCard key={product.id} onAdd={onAdd} onDetails={onDetails} product={product} />)}</div> : <div className="rounded-3xl border border-navy-900/10 bg-white py-16 text-center"><h2 className="font-serif-display text-xl text-navy-900">No matching products found.</h2><p className="mt-1 text-xs text-slate-500">Try clearing your search or selecting another category.</p></div>}
      </div></section>
    </>
  )
}

function FragrancePage({ onDetails, onQuickQuote }) {
  const [activeMood, setActiveMood] = useState('floral')
  const mood = fragranceMoods.find((item) => item.id === activeMood) || fragranceMoods[0]
  const spaProducts = products.filter((item) => item.category === 'Personal Care & Spa')
  return (
    <>
      <section className="border-b border-gold-500/20 bg-stonewarm py-16 lg:py-24"><div className={`${sectionWrap} dt-grid-2 grid gap-12 lg:grid-cols-2 lg:items-center`}><div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Hospitality & Commercial Scenting</span><h1 className="mt-3 font-serif-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">60+ Signature Fragrances for Every Space.</h1><p className="mt-5 text-base leading-relaxed text-slate-600">From welcoming hotel lobbies and luxury suites to executive offices and washrooms, Unique Diffuser Oils and Room Fresheners neutralize odors and craft a memorable sensory atmosphere.</p><div className="dt-grid-2 mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-navy-900/5 bg-white p-4"><div className="text-xs font-semibold uppercase tracking-wider text-gold-600">Unique Diffuser Oil</div><p className="mt-1 text-xs text-slate-600">Add 5–10 ml depending on diffuser capacity for long-lasting aromatic performance.</p></div><div className="rounded-2xl border border-navy-900/5 bg-white p-4"><div className="text-xs font-semibold uppercase tracking-wider text-gold-600">Unique Room Freshener</div><p className="mt-1 text-xs text-slate-600">Spray in rooms, lobbies, washrooms, and reception areas.</p></div></div><button className="mt-8 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-semibold tracking-wide text-white hover:bg-navy-800" onClick={() => onQuickQuote('Unique Diffuser Oil & Room Freshener (60+ Fragrance Sample Kit)', 'Sample Kit')} type="button">Request Fragrance Sample Kit <Icon /></button></div><div className="rounded-3xl border border-gold-500/20 bg-white p-8"><img alt="Unique fragrance products" className="mx-auto max-h-96 object-contain" src={getProductImage(products[0])} /></div></div></section>
      <section className="border-b border-navy-900/5 bg-white py-16"><div className={sectionWrap}><PageTitle eyebrow="Curated Olfactory Families" title="Explore Our Fragrance Moods" description="Select a fragrance family to see ideal spaces and hospitality applications from our 60+ options." /><div className="mt-8 flex flex-wrap justify-center gap-2.5">{fragranceMoods.map((item) => <button className={`rounded-full px-5 py-2.5 text-xs font-semibold ${item.id === activeMood ? 'bg-navy-900 text-gold-300 shadow-sm' : 'border border-navy-900/15 bg-ivory text-navy-900 hover:border-gold-500'}`} key={item.id} onClick={() => setActiveMood(item.id)} type="button">{item.label}</button>)}</div><div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-gold-500/25 bg-ivory p-8"><span className="text-xs font-semibold uppercase tracking-widest text-gold-600">{mood.label} Collection</span><h2 className="mt-1 font-serif-display text-2xl font-semibold text-navy-900">{mood.notes}</h2><p className="mt-2 text-sm text-slate-600">{mood.tone}</p><p className="mt-3 text-xs font-medium text-navy-900"><strong className="uppercase tracking-wider text-gold-600">Recommended For:</strong> {mood.spaces}</p><button className="mt-6 rounded-full bg-gold-500 px-5 py-3 text-xs font-semibold text-navy-950 hover:bg-gold-600" onClick={() => onQuickQuote(`Unique Fragrance Sample (${mood.label} Family)`, 'Sample Kit')} type="button">Add {mood.label} Sample</button></div></div></section>
      <section className="bg-ivory py-20"><div className={sectionWrap}><div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">Personal Care & Hygiene</span><h2 className="mt-2 font-serif-display text-3xl font-semibold text-navy-900 sm:text-4xl">Unique Spa & Bath Collection</h2></div><p className="max-w-md text-sm text-slate-600">Gentle, nourishing formulations designed for hotels, resorts, spas, offices, and institutional dispensers.</p></div><div className="dt-grid-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{spaProducts.map((product) => <article className="flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-5 text-center" key={product.id}><div><div className="mb-4 flex h-32 items-center justify-center rounded-xl" style={{ backgroundColor: `${product.color}15` }}><img alt="" className="h-full max-w-full object-contain" loading="lazy" src={getProductImage(product)} /></div><h3 className="font-serif-display text-lg font-semibold text-navy-900">{product.name}</h3><p className="mt-2 line-clamp-3 text-xs text-slate-600">{product.description}</p></div><button className="mt-4 w-full rounded-full bg-navy-900 py-2.5 text-xs font-semibold text-white hover:bg-navy-800" onClick={() => onDetails(product)} type="button">Inspect & Enquire</button></article>)}</div></div></section>
    </>
  )
}

function AutomotivePage({ onDetails, onAdd }) {
  const autoProducts = products.filter((item) => item.category === 'Automotive Care')
  return <section className="bg-slate-950 text-white"><div className="relative flex min-h-[460px] items-center overflow-hidden border-b border-gold-500/20"><img alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" src={getProductImage(autoProducts[1])} /><div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" /><div className={`${sectionWrap} relative py-20`}><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">The Unique Automotive Series</span><h1 className="mt-3 max-w-3xl font-serif-display text-4xl font-semibold sm:text-6xl">Professional Automotive Care. Engineered for Gloss.</h1><p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">High-performance detailing essentials for professional car wash centres and studios. Available in institutional packs and bulk drums.</p><button className={`${buttonGold} mt-8`} onClick={() => document.getElementById('auto-products')?.scrollIntoView({ behavior: 'smooth' })} type="button">Explore the Range <Icon name="arrow" /></button></div></div><div className="py-20" id="auto-products"><div className={sectionWrap}><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">The Unique Automotive Series</span><h2 className="mt-2 font-serif-display text-3xl font-semibold sm:text-4xl">4 Precision Detailing Essentials</h2><p className="mt-3 max-w-md text-sm text-slate-400">Available in institutional 5L cans and bulk drums for high-volume wash bays and studios.</p><div className="mt-10 space-y-6">{autoProducts.map((product) => <article className="flex flex-col items-center gap-6 rounded-3xl border border-gold-500/25 bg-slate-900/90 p-6 transition-colors hover:border-gold-400/70 sm:flex-row sm:p-8" key={product.id}><div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 p-3"><img alt={product.name} className="h-full w-full object-contain" src={getProductImage(product)} /></div><div className="flex-1 text-center sm:text-left"><span className="inline-block rounded-full bg-gold-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">{product.badge}</span><h3 className="mt-2 font-serif-display text-2xl font-semibold text-white">{product.name}</h3><p className="mt-2 text-xs leading-relaxed text-slate-300">{product.description}</p><p className="mt-3 text-[11px] text-slate-400"><strong className="text-gold-300">Usage:</strong> {product.usage}</p><div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:justify-start"><button className="rounded-full bg-gold-500 px-5 py-2.5 text-xs font-semibold text-navy-950 hover:bg-gold-400" onClick={() => onDetails(product)} type="button">Select Pack Size</button><button className="rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white hover:border-gold-400" onClick={() => onAdd(product, product.packs[1] || product.packs[0])} type="button">+ Add to Quote</button></div></div></article>)}</div></div></div></section>
}

function ContractPage({ onQuickQuote }) {
  const steps = [
    ['STEP 01', 'Requirement & Brief', 'Share your target sector, cleaning strength, fragrance preference, and batch volume.'],
    ['STEP 02', 'Formulation & Sample', 'Our team develops custom lab samples for performance, viscosity, and aroma approval.'],
    ['STEP 03', 'ISO 9001:2015 Production', 'Scalable batch manufacturing with quality control through blending, filling, and private labeling.'],
    ['STEP 04', 'Timely Dispatch', 'Efficient production planning and dependable logistics for recurring commercial demand.'],
  ]
  return <><section className="border-b border-gold-500/20 bg-navy-950 py-20 text-white"><div className={sectionWrap}><PageTitle dark eyebrow="ISO 9001:2015 Certified Manufacturing Partner" title="Contract Manufacturing & Custom Formulations" description="Scale your brand or institutional supply with modern production capacity, strict QA/QC testing, and tailor-made formulations across housekeeping, fragrance, spa, and automotive care." /><div className="dt-grid-4 mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([index, title, description]) => <article className="rounded-2xl border border-gold-500/25 bg-navy-900 p-6" key={index}><div className="mb-3 text-xs font-bold tracking-widest text-gold-400">{index}</div><h2 className="font-semibold text-white">{title}</h2><p className="mt-2 text-xs leading-relaxed text-slate-300">{description}</p></article>)}</div><div className="mt-10 text-center"><button className={buttonGold} onClick={() => onQuickQuote('Contract Manufacturing / Private Label Inquiry', 'Custom / Bulk')} type="button">Start Your Private Label Inquiry <Icon name="arrow" /></button></div></div></section><section className="bg-ivory py-20"><div className={sectionWrap}><PageTitle eyebrow="Single-Partner Convenience" title="Complete Housekeeping Essentials" description="Source essential day-to-day housekeeping tools alongside our in-house cleaning solutions." /><div className="dt-grid-4 mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">{essentials.map((item) => <article className="flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-white p-5 text-center" key={item.name}><div><span className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-stonewarm text-gold-600"><Icon /></span><h2 className="text-sm font-semibold text-navy-900">{item.name}</h2><p className="mt-1 text-xs text-slate-500">{item.description}</p></div></article>)}</div></div></section></>
}

function ContactPage({ quoteSummary }) {
  const [prepared, setPrepared] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', phone: '', type: 'Bulk Institutional Order', message: quoteSummary })
  useEffect(() => {
    if (quoteSummary) setForm((current) => ({ ...current, message: quoteSummary }))
  }, [quoteSummary])
  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const message = `Inquiry Type: ${form.type}\nName: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\n\nProducts & Requirements:\n${form.message}`
  const openWhatsApp = () => window.open(`https://wa.me/919589676667?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')

  return   <section className="bg-ivory py-16 lg:py-24"><div className={sectionWrap}><div className="mb-14"><PageTitle eyebrow="Beyond Products — A Commitment to Excellence" title="Request a Bulk Quote" description="Connect directly with our Ujjain team for institutional pricing, dealership opportunities, sample requests, or contract manufacturing." /></div><div className="dt-contact-grid grid items-start gap-8 lg:grid-cols-12"><div className="dt-col-7 rounded-3xl border border-navy-900/10 bg-white p-8 shadow-sm sm:p-10 lg:col-span-7"><h2 className="mb-6 font-serif-display text-2xl font-semibold text-navy-900">B2B Inquiry Form</h2><form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setPrepared(true) }}><div className="dt-grid-2 grid gap-5 sm:grid-cols-2"><label className="text-xs font-semibold uppercase tracking-wider text-navy-900">Full Name *<input autoComplete="name" className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-sm normal-case focus:border-gold-500 focus:outline-none" name="name" onChange={setField} placeholder="Name here..." required value={form.name} /></label><label className="text-xs font-semibold uppercase tracking-wider text-navy-900">Company / Hotel / Business *<input className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-sm normal-case focus:border-gold-500 focus:outline-none" name="company" onChange={setField} placeholder="Company/business/hotel" required value={form.company} /></label></div><div className="dt-grid-2 grid gap-5 sm:grid-cols-2"><label className="text-xs font-semibold uppercase tracking-wider text-navy-900">Phone / WhatsApp *<input autoComplete="tel" className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-sm normal-case focus:border-gold-500 focus:outline-none" name="phone" onChange={setField} placeholder="Phone number here..." required type="tel" value={form.phone} /></label><label className="text-xs font-semibold uppercase tracking-wider text-navy-900">Inquiry Type<select className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-sm normal-case focus:border-gold-500 focus:outline-none" name="type" onChange={setField} value={form.type}><option>Bulk Institutional Order</option><option>Dealership & Distribution</option><option>Contract Manufacturing / Private Label</option><option>Product / Fragrance Sample Request</option></select></label></div><label className="block text-xs font-semibold uppercase tracking-wider text-navy-900">Products & Requirements *<textarea className="mt-1.5 w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-sm normal-case focus:border-gold-500 focus:outline-none" name="message" onChange={setField} placeholder="Tell us the products, pack sizes, or custom formulation needs..." required rows="4" value={form.message} /></label><div className="flex flex-wrap gap-3 pt-2"><button className={buttonGold} type="submit">Send Inquiry</button><button className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500" onClick={openWhatsApp} type="button"><Icon name="message" /> Send via WhatsApp</button></div></form>{prepared && <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900"><strong>Inquiry prepared successfully!</strong><p className="mt-1.5 text-xs text-emerald-800">Thank you, {form.name} ({form.company}). Your {form.type} inquiry has been prepared for Ujjaini Chemicals (ujjainichemicals@gmail.com / +91 95896 76667).</p></div>}</div><aside className="dt-col-5 space-y-6 rounded-3xl border border-gold-500/30 bg-navy-900 p-8 text-white sm:p-10 lg:col-span-5"><div><span className="rounded-full bg-gold-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-300">ISO 9001:2015 Certified Facility</span><h2 className="mt-4 font-serif-display text-2xl font-semibold">Ujjaini Chemicals</h2><p className="mt-1 text-xs text-slate-300">Hygiene • Fragrance • Performance</p></div><div className="space-y-4 border-t border-white/10 pt-5 text-sm"><div><div className="text-xs font-semibold uppercase tracking-wider text-gold-300">Address</div><p className="mt-0.5 text-slate-200">Hatkeshwar Vihar, Daudkhedi, Ujjain, Madhya Pradesh</p></div><div><div className="text-xs font-semibold uppercase tracking-wider text-gold-300">Office / Sales Numbers</div><a className="mt-0.5 text-slate-200 hover:text-gold-300" href="tel:+919589676667">+91 95896 76667</a> / <a className="text-slate-200 hover:text-gold-300" href="tel:+917489953107">+91 74899 53107</a></div><div><div className="text-xs font-semibold uppercase tracking-wider text-gold-300">Email</div><a className="mt-0.5 block text-slate-200 hover:text-gold-300" href="mailto:ujjainichemicals@gmail.com">ujjainichemicals@gmail.com</a></div><div><div className="text-xs font-semibold uppercase tracking-wider text-gold-300">Website</div><p className="mt-0.5 text-slate-200">ujjainichemicals.com</p></div></div><a className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-500" href="https://wa.me/919589676667" rel="noreferrer" target="_blank"><Icon name="message" /> Chat on WhatsApp: +91 95896 76667</a></aside></div></div></section>
}

export {
  AboutPage,
  AutomotivePage,
  BottleIllustration,
  ContactPage,
  ContractPage,
  FragrancePage,
  HomePage,
  ProductCard,
  ProductsPage,
}
