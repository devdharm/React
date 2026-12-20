import { useEffect, useMemo, useState } from 'react'
import { SiteLayout, paths, routeFromPath } from './components/SiteLayout.jsx'
import Icon from './components/Icon.jsx'
import { getProductImage } from './data.js'
import {
  AboutPage,
  AutomotivePage,
  ContactPage,
  ContractPage,
  FragrancePage,
  HomePage,
  ProductsPage,
} from './pages.jsx'
import './App.css'

function ProductModal({ product, onClose, onAdd }) {
  const [pack, setPack] = useState('')

  useEffect(() => {
    if (product) setPack(product.packs[1] || product.packs[0])
  }, [product])

  useEffect(() => {
    if (!product) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [product, onClose])

  if (!product) return null
  const whatsappText = `Hi Ujjaini Chemicals, I would like bulk pricing for ${product.name} (${pack}).`

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm" onClick={onClose} role="presentation">
      <section aria-labelledby="product-modal-title" aria-modal="true" className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-navy-900/10 bg-white shadow-2xl" onClick={(event) => event.stopPropagation()} role="dialog">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-navy-900/10 bg-white px-6 py-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">{product.category}</span>
          <button aria-label="Close product details" className="rounded-full p-2 text-navy-900 hover:bg-slate-100" onClick={onClose} type="button"><Icon name="close" /></button>
        </div>
        <div className="grid items-start gap-8 p-6 sm:p-8 md:grid-cols-12">
          <div className="rounded-2xl border border-navy-900/10 p-6 md:col-span-5" style={{ backgroundColor: `${product.color}15` }}><img alt={product.name} className="mx-auto h-64 w-full object-contain" src={getProductImage(product)} /><div className="mt-3 text-center text-xs font-semibold text-navy-900">{product.badge}</div></div>
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700"><Icon name="check" /> ISO 9001:2015 Certified Formulation</span>
            <h2 className="mt-3 font-serif-display text-2xl font-semibold text-navy-900 sm:text-3xl" id="product-modal-title">{product.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>
            <div className="mt-5"><div className="mb-2 text-xs font-semibold uppercase tracking-wider text-navy-900">Select Pack Size</div><div className="flex flex-wrap gap-2">{product.packs.map((size) => <button className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${pack === size ? 'bg-navy-900 text-gold-300' : 'border border-navy-900/15 bg-ivory text-navy-900 hover:border-gold-500'}`} key={size} onClick={() => setPack(size)} type="button">{size}</button>)}</div></div>
            <div className="mt-5 rounded-2xl border border-navy-900/10 bg-navy-900/5 p-4"><div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-900"><Icon /> Usage & Dilution Instructions</div><p className="mt-1.5 text-xs leading-relaxed text-slate-700">{product.usage}</p></div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-900/10 pt-5">
              <button className="flex-1 rounded-full bg-gold-500 px-5 py-3 text-xs font-semibold tracking-wide text-navy-950 transition-colors hover:bg-gold-600" onClick={() => onAdd(product, pack)} type="button">+ Add to Bulk Quote List</button>
              <a className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600 px-5 py-3 text-xs font-semibold text-emerald-700 hover:bg-emerald-50" href={`https://wa.me/919589676667?text=${encodeURIComponent(whatsappText)}`} rel="noreferrer" target="_blank"><Icon name="message" /> WhatsApp Price</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function QuoteDrawer({ items, onClose, onRemove, onProceed }) {
  const summary = items.map((item) => `- ${item.name} (${item.pack}) x ${item.qty}`).join('\n')
  const whatsappUrl = `https://wa.me/919589676667?text=${encodeURIComponent(`Requested Products:\n${summary}`)}`

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-navy-950/60 backdrop-blur-sm" onClick={onClose} role="presentation">
      <aside aria-label="Your B2B Quote List" className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-navy-900/10 p-6">
          <div><h2 className="font-serif-display text-xl font-semibold text-navy-900">Your B2B Quote List</h2><p className="mt-0.5 text-xs text-slate-500">Add products & send one consolidated inquiry</p></div>
          <button aria-label="Close quote list" className="rounded-full p-2 text-navy-900 hover:bg-slate-100" onClick={onClose} type="button"><Icon name="close" /></button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {!items.length ? <div className="py-12 text-center text-slate-500"><Icon className="mx-auto mb-3 h-10 w-10 text-slate-300" name="cart" /><p className="text-sm font-medium text-navy-900">Your quote list is empty</p><p className="mt-1 text-xs">Browse the Unique catalogue and add products for a consolidated bulk rate.</p></div> : items.map((item, index) => <div className="flex items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-ivory p-4" key={`${item.name}:${item.pack}`}><div><div className="text-sm font-semibold text-navy-900">{item.name}</div><div className="text-xs font-medium text-gold-600">{item.pack} • Units: {item.qty}</div></div><button aria-label={`Remove ${item.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" onClick={() => onRemove(index)} type="button"><Icon name="close" /></button></div>)}
        </div>
        <div className="space-y-3 border-t border-navy-900/10 bg-ivory p-6">
          <button className="w-full rounded-full bg-gold-500 py-3.5 text-sm font-semibold text-navy-950 hover:bg-gold-600" onClick={onProceed} type="button">Proceed to Bulk Quote Form</button>
          <a aria-disabled={!items.length} className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 ${items.length ? '' : 'pointer-events-none opacity-50'}`} href={whatsappUrl} rel="noreferrer" target="_blank"><Icon name="message" /> Send List on WhatsApp</a>
        </div>
      </aside>
    </div>
  )
}

function App() {
  const [page, setPage] = useState(() => routeFromPath(window.location.pathname))
  const [category, setCategory] = useState('All Products')
  const [quoteItems, setQuoteItems] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const handlePopState = () => setPage(routeFromPath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = 'Ujjaini Chemicals — Excellence in Every Drop. Freshness in Every Space.'
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const quoteCount = useMemo(() => quoteItems.reduce((total, item) => total + item.qty, 0), [quoteItems])
  const quoteSummary = quoteItems.length
    ? `Requested Products:\n${quoteItems.map((item) => `- ${item.name} (${item.pack}) x ${item.qty}`).join('\n')}`
    : ''

  const navigate = (nextPage, nextCategory) => {
    const route = paths[nextPage] || '/'
    if (window.location.pathname !== route) window.history.pushState({}, '', route)
    setPage(nextPage)
    if (nextCategory) setCategory(nextCategory)
    setDrawerOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addToQuote = (product, pack = product.packs?.[0] || 'Bulk Institutional Supply') => {
    const name = product.name
    setQuoteItems((items) => {
      const found = items.find((item) => item.name === name && item.pack === pack)
      return found
        ? items.map((item) => item === found ? { ...item, qty: item.qty + 1 } : item)
        : [...items, { name, pack, qty: 1 }]
    })
    setToast(`Added "${name}" (${pack}) to your Quote List`)
  }

  const quickQuote = (name, pack) => {
    addToQuote({ name, packs: [pack] }, pack)
    navigate('contact')
  }

  const handleModalAdd = (product, pack) => {
    addToQuote(product, pack)
    setSelectedProduct(null)
  }

  const removeQuoteItem = (index) => setQuoteItems((items) => items.filter((_, itemIndex) => itemIndex !== index))

  let content
  switch (page) {
    case 'about':
      content = <AboutPage />
      break
    case 'products':
      content = <ProductsPage category={category} onAdd={addToQuote} onDetails={setSelectedProduct} setCategory={setCategory} />
      break
    case 'fragrance-spa':
      content = <FragrancePage onDetails={setSelectedProduct} onQuickQuote={quickQuote} />
      break
    case 'automotive':
      content = <AutomotivePage onAdd={addToQuote} onDetails={setSelectedProduct} />
      break
    case 'contract':
      content = <ContractPage onQuickQuote={quickQuote} />
      break
    case 'contact':
      content = <ContactPage quoteSummary={quoteSummary} />
      break
    default:
      content = <HomePage onNavigate={navigate} onQuickQuote={(name, pack) => addToQuote({ name, packs: [pack] }, pack)} />
  }

  return (
    <>
      <SiteLayout onNavigate={navigate} onOpenQuotes={() => setDrawerOpen(true)} page={page} quoteCount={quoteCount}>{content}</SiteLayout>
      <ProductModal onAdd={handleModalAdd} onClose={() => setSelectedProduct(null)} product={selectedProduct} />
      {drawerOpen && <QuoteDrawer items={quoteItems} onClose={() => setDrawerOpen(false)} onProceed={() => navigate('contact')} onRemove={removeQuoteItem} />}
      {toast && <div className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900 px-5 py-3 text-xs font-medium text-white shadow-xl" role="status"><Icon name="check" className="h-4 w-4 text-gold-400" />{toast}</div>}
    </>
  )
}

export default App
