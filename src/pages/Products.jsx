import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'
import { products } from '../data/products'

const filters = ['All', 'Monocrystalline PERC', 'Bifacial Mono', 'Half-Cell Mono', 'HJT Module', 'TOPCon Module', 'Polycrystalline']

function SpecRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2.5" style={{ borderBottom: '1px solid #E2E8F0' }}>
      <span className="text-xs text-[#94A3B8]">{label}</span>
      <span className="text-xs font-semibold text-[#0F1F3D]">{value}</span>
    </div>
  )
}

function ProductCard({ product }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 flex flex-col card-shadow hover:card-shadow-lg">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,31,61,0.65) 0%, transparent 55%)' }}/>
        {product.badge && (
          <span className="absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 uppercase tracking-wider text-white"
            style={{ background: product.accent }}>
            {product.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-4">
          <div className="text-[10px] text-white/70 uppercase tracking-[0.15em] mb-0.5">{product.type}</div>
          <h3 className="text-2xl font-black text-white uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            {product.name}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1" style={{ padding: '48px' }}>
        {/* Key stats */}
        <div className="flex gap-4 mb-4 pb-4" style={{ borderBottom: '1px solid #E2E8F0' }}>
          {[['Power', product.wattage], ['Efficiency', product.efficiency], ['Warranty', product.warranty]].map(([l, v]) => (
            <div key={l}>
              <div className="font-bold text-lg leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: product.accent }}>{v}</div>
              <div className="text-[10px] text-[#94A3B8] uppercase tracking-wider">{l}</div>
            </div>
          ))}
        </div>

        <p className="text-[#475569] text-sm leading-relaxed mb-4">{product.description}</p>

        {/* Expandable specs */}
        <button onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-[#E8A000] transition-colors mb-2">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }}>
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {expanded ? 'Hide' : 'Full'} Specifications
        </button>

        {expanded && (
          <div className="mb-4">
            <SpecRow label="Open Circuit Voltage (Voc)" value={product.voc}/>
            <SpecRow label="Short Circuit Current (Isc)" value={product.isc}/>
            <SpecRow label="Cell Configuration" value={product.cells}/>
            <SpecRow label="Module Dimensions" value={product.dimensions}/>
            <SpecRow label="Module Weight" value={product.weight}/>
          </div>
        )}

        <div className="mt-auto pt-4" style={{ borderTop: '1px solid #E2E8F0' }}>
          <Button to="/contact" variant="outline" size="sm" className="w-full justify-center" arrow>
            Request Quotation
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('All')
  const headerRef = useInView()
  const gridRef = useInView()

  const filtered = activeFilter === 'All' ? products : products.filter(p => p.type === activeFilter)

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* ── Header ── */}
      <section ref={headerRef} className="relative hex-bg-dark overflow-hidden page-header"
        style={{ background: '#0F1F3D', paddingBottom: '48px' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(232,160,0,0.1), transparent 60%)' }}/>
        <div className="container relative z-10">
          <div className="reveal max-w-3xl">
            <span className="inline-block text-[#E8A000] text-sm font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Products</span>
            <h1 className="font-black uppercase leading-none text-white mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(52px, 6vw, 88px)' }}>
              Solar PV Modules<br/><span className="text-gradient-gold">Built to Perform</span>
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              From residential rooftops to utility-scale solar farms — complete range for every application.
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-6 mt-10" style={{ transitionDelay: '150ms' }}>
            {[['6','Product Lines'],['23.5%','Peak Efficiency'],['30yr','Max Warranty'],['IEC','Certified']].map(([v,l]) => (
              <div key={l} className="flex items-center gap-3">
                <div className="text-2xl font-black text-[#E8A000]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                <div className="text-xs text-[#64748B] uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: '#1E3A5F' }}/>
      </section>

      {/* ── Filter + Grid ── */}
      <section ref={gridRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-12">
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className="text-sm uppercase tracking-[0.12em] font-semibold transition-all duration-200"
                style={{
                  padding: '12px 24px',
                  background: activeFilter === f ? '#E8A000' : 'white',
                  color: activeFilter === f ? 'white' : '#475569',
                  border: `1px solid ${activeFilter === f ? '#E8A000' : '#E2E8F0'}`,
                  boxShadow: activeFilter === f ? '0 2px 8px rgba(232,160,0,0.3)' : 'none',
                }}>
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <div key={p.id}>
                <ProductCard product={p}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Help CTA ── */}
      <section className="section-sm" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0' }}>
        <div className="container text-center">
          <div className="max-w-xl mx-auto">
            <h3 className="text-4xl font-black text-[#0F1F3D] uppercase mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Need Help Choosing?
            </h3>
            <p className="text-[#475569] mb-6">Our technical team helps you select the right module for your project requirements and budget.</p>
            <Button to="/contact" size="lg" arrow>Talk to Our Experts</Button>
          </div>
        </div>
      </section>
    </main>
  )
}
