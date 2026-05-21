import { useInView } from '../hooks/useInView'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'

const values = [
  { icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z', title: 'Quality First', text: 'Every module undergoes rigorous testing at multiple production stages. We never compromise on quality.' },
  { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', title: 'Reliability', text: 'Built to withstand harsh weather conditions with up to 30 years of performance warranty.' },
  { icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z', title: 'Innovation', text: 'Continuous R&D investment in TOPCon, HJT, and bifacial technologies keeps us at the industry frontier.' },
  { icon: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z', title: 'Sustainability', text: 'Committed to clean manufacturing processes and helping customers reduce carbon footprints globally.' },
]

const certifications = [
  { name: 'ISO 9001:2015', body: 'Quality Management' },
  { name: 'IEC 61215', body: 'Crystalline Silicon Modules' },
  { name: 'IEC 61730', body: 'Safety Qualification' },
  { name: 'TÜV Rheinland', body: 'Performance Certification' },
  { name: 'MCS Certified', body: 'Microgeneration Standard' },
  { name: 'CE Marking', body: 'European Conformity' },
  { name: 'UL 61730', body: 'UL Safety Certification' },
]

const milestones = [
  { year: '2024', event: 'Desun Solar Power established at Batam Executive Industrial Park, Indonesia', active: true },
  { year: '2024', event: 'First production lines commissioned — initial 500MW capacity, 200+ employees hired' },
  { year: '2024', event: 'ISO 9001:2015 certification obtained; DS-420M PERC and DS-380P product lines launched' },
  { year: '2025', event: 'Bifacial DS-550BF and half-cell DS-480HM series launched for utility-scale projects' },
  { year: '2025', event: 'Factory expansion to 27,000 m² complete — 85 automated machines in full operation' },
  { year: '2025', event: 'HJT module series DS-600HJT launched with 23.2% efficiency, 500+ employees on board' },
  { year: '2026', event: 'TOPCon DS-660TOPCon launched — 23.5% efficiency; 2GW annual production capacity achieved' },
]

export default function About() {
  const headerRef = useInView()
  const storyRef = useInView()
  const valuesRef = useInView()
  const certRef = useInView()
  const timelineRef = useInView()

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* ── Header ── */}
      <section ref={headerRef} className="relative overflow-hidden hex-bg-dark page-header"
        style={{ background: '#0F1F3D' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(232,160,0,0.1), transparent 60%)' }}/>
        <div className="container relative z-10">
          <div className="reveal max-w-3xl">
            <span className="inline-block text-[#E8A000] text-sm font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>About Us</span>
            <h1 className="font-black uppercase leading-none text-white mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(52px, 6vw, 88px)' }}>
              Born in Batam,<br/><span className="text-gradient-gold">Built for the World</span>
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed">
              Established in 2024, Desun Solar Power is Indonesia's newest and most advanced solar PV module manufacturer — engineered for the clean energy future.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: '#1E3A5F' }}/>
      </section>

      {/* ── Company Story ── */}
      <section ref={storyRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <SectionTitle eyebrow="Our Story" title="A New Standard in Solar Manufacturing"
                subtitle="Desun Solar Power was founded with a clear mission: bring world-class solar module manufacturing to Indonesia and deliver clean energy solutions globally."/>
              <p className="text-[#475569] leading-relaxed mb-5">
                Established in 2024 at Batam Executive Industrial Park, we built our 27,000 m² facility from the ground up with the latest automated manufacturing technology. Our strategic location provides direct access to global shipping routes, making Desun a competitive force in the international solar market.
              </p>
              <p className="text-[#475569] leading-relaxed mb-8">
                Today, our facility operates 85 automated production machines staffed by over 500 skilled engineers and technicians. Every module we produce meets the highest international standards — backed by TÜV Rheinland, IEC, and ISO certifications.
              </p>
              <Button to="/contact" arrow>Partner With Us</Button>
            </div>
            <div className="reveal-right">
              <div className="relative">
                <div className="w-full h-80 overflow-hidden" style={{ border: '1px solid #E2E8F0', background: 'linear-gradient(135deg, #0F1F3D, #1E3A5F)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80"
                    alt="Desun Solar manufacturing facility"
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.opacity = '0' }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {[['2024','Year Founded'],['2GW','Annual Capacity'],['27K㎡','Factory Area'],['50+','Countries Served']].map(([v,l]) => (
                    <div key={l} className="bg-white border border-[#E2E8F0] card-shadow" style={{ padding: '40px' }}>
                      <div className="text-3xl font-black text-[#E8A000] leading-none mb-0.5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                      <div className="text-xs text-[#475569] font-medium">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="section-sm" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden bg-white card-shadow" style={{ border: '1px solid #E2E8F0', padding: '60px' }}>
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: '#E8A000' }}/>
              <div className="text-[#E8A000] text-xs font-bold tracking-[0.2em] uppercase mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Our Mission</div>
              <h3 className="text-4xl font-black text-[#0F1F3D] uppercase leading-none mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Illuminate Every Corner of the World</h3>
              <p className="text-[#475569] leading-relaxed">
                To manufacture the most reliable, efficient, and cost-effective solar PV modules, enabling individuals, businesses, and communities to achieve energy independence through clean solar power.
              </p>
            </div>
            <div className="relative overflow-hidden bg-white card-shadow" style={{ border: '1px solid #E2E8F0', padding: '60px' }}>
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: '#E8713E' }}/>
              <div className="text-[#E8713E] text-xs font-bold tracking-[0.2em] uppercase mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Our Vision</div>
              <h3 className="text-4xl font-black text-[#0F1F3D] uppercase leading-none mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Southeast Asia's Most Innovative Solar Maker</h3>
              <p className="text-[#475569] leading-relaxed">
                To be recognized globally for superior product quality, cutting-edge technology, and unwavering commitment to a sustainable planet — starting from Batam, reaching every corner of the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section ref={valuesRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="reveal text-center mb-14">
            <SectionTitle eyebrow="Core Values" title="What Drives Us Every Day" center/>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {values.map(({ icon, title, text }, i) => (
              <div key={title} className="reveal bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow hover:card-shadow-lg"
                style={{ transitionDelay: `${i * 80}ms`, padding: '48px' }}>
                <div className="w-12 h-12 flex items-center justify-center mb-5"
                  style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid rgba(232,160,0,0.25)' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5"><path d={icon}/></svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F1F3D] uppercase mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section ref={timelineRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="reveal text-center mb-14">
            <SectionTitle eyebrow="Our Journey" title="Milestones That Matter" center/>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
              style={{ background: 'linear-gradient(to bottom, transparent, #E8A000 10%, #E8A000 90%, transparent)', transform: 'translateX(-50%)' }}/>
            <div className="space-y-8">
              {milestones.map(({ year, event, active }, i) => (
                <div key={i} className={`reveal flex flex-col md:flex-row items-start md:items-center gap-6 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="inline-block bg-white border border-[#E2E8F0] card-shadow" style={{ maxWidth: '440px', padding: '40px' }}>
                      <p className="text-[#475569] text-sm leading-relaxed">{event}</p>
                    </div>
                  </div>
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 flex items-center justify-center font-black"
                      style={{ background: active ? '#E8A000' : '#0F1F3D', color: 'white', fontFamily: "'Barlow Condensed', sans-serif", fontSize: '13px', letterSpacing: '0.05em' }}>
                      {year}
                    </div>
                  </div>
                  <div className="flex-1"/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section ref={certRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="reveal text-center mb-14">
            <SectionTitle eyebrow="Certifications" title="Internationally Recognized Standards"
              subtitle="Our modules are certified by the world's leading testing and certification bodies." center/>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {certifications.map(({ name, body }, i) => (
              <div key={name} className="reveal flex flex-col items-center text-center bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow"
                style={{ transitionDelay: `${i * 80}ms`, padding: '40px' }}>
                <div className="w-12 h-12 flex items-center justify-center mb-3"
                  style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid rgba(232,160,0,0.2)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4"/>
                  </svg>
                </div>
                <div className="text-[#0F1F3D] text-sm font-bold mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{name}</div>
                <div className="text-[#94A3B8] text-xs">{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-sm" style={{ background: 'linear-gradient(135deg, #E8A000, #F0A500 50%, #E8713E)' }}>
        <div className="container text-center">
          <h2 className="text-5xl font-black uppercase text-white mb-4" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            Ready to Work With Us?
          </h2>
          <p className="text-white/80 mb-8 text-lg max-w-lg mx-auto">
            Explore our full product range or reach out for a custom quote and technical consultation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button to="/products" className="!bg-white !text-[#E8A000] hover:!bg-[#F7F9FC]" size="lg" arrow>View Products</Button>
            <Button to="/contact" className="!bg-transparent !text-white !border-2 !border-white hover:!bg-[rgba(255,255,255,0.15)]" size="lg">Get a Quote</Button>
          </div>
        </div>
      </section>
    </main>
  )
}
