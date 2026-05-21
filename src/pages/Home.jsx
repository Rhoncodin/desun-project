import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import Button from '../components/ui/Button'
import SectionTitle from '../components/ui/SectionTitle'
import { products } from '../data/products'

/* ── Solar Orb (for hero) ── */
function SolarOrb() {
  return (
    <div className="relative w-full max-w-lg mx-auto" style={{ aspectRatio: '1' }}>
      <div className="absolute inset-0 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(232,160,0,0.15) 0%, transparent 70%)', animation: 'pulse-ring 3s ease-in-out infinite' }}/>
      <div className="absolute inset-4" style={{ animation: 'spin-slow 22s linear infinite' }}>
        <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
          <circle cx="150" cy="150" r="140" stroke="rgba(232,160,0,0.2)" strokeWidth="1" strokeDasharray="8 6"/>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180
            return <circle key={i} cx={150 + 140 * Math.cos(angle)} cy={150 + 140 * Math.sin(angle)} r="5" fill="#E8A000" opacity={i % 3 === 0 ? 0.9 : 0.25}/>
          })}
        </svg>
      </div>
      <div className="absolute inset-12" style={{ animation: 'spin-slow-rev 15s linear infinite' }}>
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          <circle cx="100" cy="100" r="90" stroke="#E8A000" strokeWidth="0.75" strokeDasharray="4 8" opacity="0.5"/>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180
            const x = 100 + 90 * Math.cos(angle), y = 100 + 90 * Math.sin(angle)
            return <polygon key={i} points={`${x},${y-5} ${x+4},${y+2.5} ${x-4},${y+2.5}`} fill="#E8A000" opacity="0.7"/>
          })}
        </svg>
      </div>
      <div className="absolute inset-20 flex items-center justify-center">
        <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
          {[[80,80],[80,48],[80,112],[52,64],[108,64],[52,96],[108,96]].map(([cx, cy], i) => (
            <polygon key={i}
              points={Array.from({length:6},(_,k)=>{const a=k*60*Math.PI/180-Math.PI/6;return `${cx+16*Math.cos(a)},${cy+16*Math.sin(a)}`}).join(' ')}
              fill={i === 0 ? 'rgba(232,160,0,0.3)' : 'rgba(232,160,0,0.08)'}
              stroke="#E8A000" strokeWidth={i === 0 ? '1.5' : '0.75'} opacity={i === 0 ? 1 : 0.7}
            />
          ))}
          {Array.from({length:6}).map((_,i)=>{const a=i*60*Math.PI/180-Math.PI/6;return <line key={i} x1={80+18*Math.cos(a)} y1={80+18*Math.sin(a)} x2={80+36*Math.cos(a)} y2={80+36*Math.sin(a)} stroke="#E8A000" strokeWidth="1.5" opacity="0.5"/>})}
          <circle cx="80" cy="80" r="10" fill="#E8A000"/>
          <circle cx="80" cy="80" r="5" fill="white"/>
        </svg>
      </div>
    </div>
  )
}

/* ── Product card ── */
function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow hover:card-shadow-lg bg-white">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,31,61,0.6) 0%, transparent 60%)' }}/>
        {product.badge && (
          <span className="absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 uppercase tracking-wider text-white"
            style={{ background: product.accent }}>
            {product.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-4">
          <div className="text-[10px] text-white/70 uppercase tracking-[0.15em]">{product.type}</div>
        </div>
      </div>
      <div className="card-pad">
        <h3 className="text-2xl font-black text-[#0F1F3D] uppercase mb-3 group-hover:text-[#E8A000] transition-colors"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
          {product.name}
        </h3>
        <div className="flex items-center gap-4 mb-3">
          <span className="font-bold text-sm" style={{ color: product.accent }}>{product.wattage}</span>
          <span className="text-[#94A3B8] text-sm">{product.efficiency} eff.</span>
        </div>
        <p className="text-[#475569] text-sm leading-relaxed mb-4 line-clamp-2">{product.description}</p>
        <Link to="/products" className="text-sm font-semibold text-[#E8A000] flex items-center gap-1.5 hover:gap-3 transition-all">
          View Specs
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
      </div>
    </div>
  )
}

/* ── Feature card ── */
function FeatureCard({ icon, title, text, delay = 0 }) {
  return (
    <div className="reveal group bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow hover:card-shadow-lg card-pad"
      style={{ transitionDelay: `${delay}ms` }}>
      <div className="w-12 h-12 flex items-center justify-center mb-5 transition-all"
        style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid rgba(232,160,0,0.3)' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5">
          <path d={icon}/>
        </svg>
      </div>
      <h3 className="text-xl font-bold text-[#0F1F3D] mb-2 uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
        {title}
      </h3>
      <p className="text-[#475569] text-sm leading-relaxed">{text}</p>
    </div>
  )
}

export default function Home() {
  const statsRef = useInView()
  const productsRef = useInView()
  const featuresRef = useInView()
  const mfgRef = useInView()

  return (
    <main>
      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center hex-bg-dark"
        style={{ background: '#0F1F3D', paddingTop: '72px' }}>
        {/* Warm gradient accent */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 40%, rgba(232,160,0,0.12) 0%, transparent 60%)' }}/>
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(232,160,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,160,0,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }}/>

        <div className="container relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 text-xs uppercase tracking-[0.2em] font-semibold"
                style={{ background: 'rgba(232,160,0,0.12)', border: '1px solid rgba(232,160,0,0.35)', color: '#E8A000', animation: 'fadeUp .6s ease .1s both' }}>
                <span className="w-2 h-2 rounded-full bg-[#E8A000]" style={{ animation: 'pulse-ring 2s ease infinite' }}/>
                Solar PV Module Manufacturer · Batam, Indonesia
              </div>
              <h1 className="font-black leading-[0.95] uppercase mb-6"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(38px, 7vw, 96px)', animation: 'fadeUp .7s ease .2s both' }}>
                <span className="text-white">Powering</span><br/>
                <span className="text-gradient-gold">Tomorrow's</span><br/>
                <span className="text-white">Clean Energy</span>
              </h1>
              <p className="text-[#94A3B8] text-lg leading-relaxed max-w-xl mb-8"
                style={{ animation: 'fadeUp .7s ease .35s both' }}>
                Desun Solar Power manufactures premium solar PV modules with cutting-edge automation at our 27,000 m² facility in Batam Executive Industrial Park, Indonesia.
              </p>
              <div className="flex flex-wrap gap-4 mb-12" style={{ animation: 'fadeUp .7s ease .5s both' }}>
                <Button to="/products" size="lg" arrow>Explore Products</Button>
                <Button to="/about" variant="ghost-dark" size="lg">About Desun →</Button>
              </div>
              {/* Stats row */}
              <div className="flex flex-wrap" style={{ border: '1px solid rgba(232,160,0,0.2)', background: 'rgba(255,255,255,0.04)', animation: 'fadeUp .7s ease .65s both' }}>
                {[['85+','Machines'],['500+','Employees'],['27,000㎡','Factory'],['2GW','Capacity']].map(([v,l],i) => (
                  <div key={l} className={`flex flex-col items-center text-center px-5 py-3 ${i > 0 ? 'border-l border-[rgba(232,160,0,0.2)]' : ''}`}>
                    <div className="text-2xl font-black text-[#E8A000] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                    <div className="text-[10px] text-[#64748B] uppercase tracking-[0.1em]">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: Orb */}
            <div style={{ animation: 'fadeIn .9s ease .3s both' }}>
              <SolarOrb />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] text-[#64748B] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#E8A000] to-transparent"/>
        </div>
      </section>

      {/* ══ STATS BAND ═══════════════════════════════════════════ */}
      <section ref={statsRef} style={{ background: 'linear-gradient(90deg, #E8A000, #F0A500 50%, #E8A000)' }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { num: '85+', label: 'Automated Machines', icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20' },
              { num: '500+', label: 'Skilled Employees', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75' },
              { num: '27,000㎡', label: 'Factory Area', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10' },
              { num: '2 GW', label: 'Annual Capacity', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
            ].map(({ num, label, icon }, i) => (
              <div key={i} className="reveal flex flex-col items-center text-center py-8 px-4"
                style={{ transitionDelay: `${i * 100}ms`, borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.3)' : 'none', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.3)' : 'none' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" className="mb-3">
                  <path d={icon}/>
                </svg>
                <div className="text-5xl font-black text-white leading-none mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{num}</div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTS PREVIEW ═════════════════════════════════════ */}
      <section ref={productsRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="reveal">
              <SectionTitle eyebrow="Our Products" title={'Premium\nSolar Modules'}
                subtitle="From monocrystalline PERC to cutting-edge TOPCon — engineered for maximum yield."/>
            </div>
            <div className="reveal" style={{ transitionDelay: '150ms' }}>
              <Button to="/products" variant="outline" arrow>View All Products</Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
                <ProductCard product={p}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY DESUN ═══════════════════════════════════════════ */}
      <section ref={featuresRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="reveal text-center mb-14">
            <SectionTitle eyebrow="Why Choose Desun" title="Built for Performance,\nDesigned to Last"
              subtitle="Every module passes rigorous quality checks before leaving our facility." center/>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            <FeatureCard delay={0}
              icon="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z"
              title="ISO Certified Quality" text="ISO 9001:2015 certified processes ensure every module meets international standards for reliability and performance."/>
            <FeatureCard delay={100}
              icon="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
              title="High Efficiency" text="Advanced cell technology delivers up to 23.5% module efficiency — maximizing your energy yield per m²."/>
            <FeatureCard delay={200}
              icon="M3 21l1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"
              title="Expert Support" text="Dedicated technical team provides pre-sales consultation, installation guidance, and after-sales service."/>
            <FeatureCard delay={300}
              icon="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
              title="25–30 Year Warranty" text="Industry-leading product warranties backed by our commitment to long-term module performance."/>
          </div>
        </div>
      </section>

      {/* ══ MANUFACTURING PREVIEW ══════════════════════════════ */}
      <section ref={mfgRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="reveal-left">
              <div className="relative overflow-hidden" style={{ borderRadius: '2px' }}>
                <img
                  src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=800&q=80"
                  alt="Desun Solar manufacturing facility"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,31,61,0.7) 0%, transparent 50%)' }}/>
                {/* Overlay stats */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="grid grid-cols-3 gap-2">
                    {[['27,000㎡','Factory'],['85','Machines'],['500+','Staff']].map(([v,l]) => (
                      <div key={l} className="text-center p-2" style={{ background: 'rgba(15,31,61,0.8)', backdropFilter: 'blur(8px)' }}>
                        <div className="text-lg font-black text-[#E8A000]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                        <div className="text-[9px] text-white/60 uppercase tracking-wider">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute top-4 left-4 text-xs font-bold tracking-[0.15em] uppercase px-3 py-1.5 text-white"
                  style={{ background: '#E8A000' }}>
                  Batam Facility
                </div>
              </div>
            </div>
            {/* Content */}
            <div className="reveal-right">
              <SectionTitle eyebrow="Our Facility" title="World-Class Manufacturing"
                subtitle="Our Batam facility combines state-of-the-art automation with a skilled workforce to deliver consistent, high-quality solar modules at scale."/>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[['27,000㎡','Factory Area'],['85','Automated Machines'],['500+','Employees'],['2GW','Annual Capacity']].map(([v,l]) => (
                  <div key={l} className="bg-white border border-[#E2E8F0] card-shadow card-pad-sm">
                    <div className="text-3xl font-black text-[#E8A000] leading-none mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                    <div className="text-sm text-[#475569]">{l}</div>
                  </div>
                ))}
              </div>
              <Button to="/manufacturing" size="lg" arrow>See Our Facility</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24" style={{ background: 'linear-gradient(135deg, #E8A000, #F0A500 50%, #E8713E)' }}>
        <div className="absolute inset-0 pointer-events-none opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='104'%3E%3Cpath d='M30 2L2 18v34l28 16 28-16V18z' fill='none' stroke='white' stroke-width='2'/%3E%3C/svg%3E\")" }}/>
        <div className="container relative z-10 text-center">
          <span className="inline-block text-white/60 text-sm font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Ready to Go Solar?</span>
          <h2 className="font-black text-white uppercase leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(36px, 6vw, 88px)' }}>
            Let's Build a Brighter<br/>Future Together
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
            Contact our team for product inquiries, technical specs, or partnership opportunities.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button to="/contact" className="!bg-white !text-[#E8A000] hover:!bg-[#F7F9FC]" size="lg" arrow>
              Contact Us Today
            </Button>
            <Button to="/products" className="!bg-transparent !text-white !border-2 !border-white hover:!bg-[rgba(255,255,255,0.15)]" size="lg">
              View Products
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
