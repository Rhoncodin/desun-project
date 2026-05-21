import { useInView } from '../hooks/useInView'
import SectionTitle from '../components/ui/SectionTitle'
import Button from '../components/ui/Button'

const processSteps = [
  { step: '01', title: 'Silicon Wafer Inspection', desc: 'Incoming silicon wafers undergo automated optical inspection for cracks, contamination, and dimensional accuracy.', icon: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z' },
  { step: '02', title: 'Cell Processing', desc: 'Multi-step cell fabrication including texturing, diffusion, anti-reflection coating, and metallization printing.', icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
  { step: '03', title: 'Cell Testing & Sorting', desc: 'Automated electroluminescence imaging and flash testing classifies cells by power output and efficiency bin.', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z' },
  { step: '04', title: 'Module Lamination', desc: 'Automated string tabbing and bussing, followed by precision glass-EVA-cell-EVA-backsheet lamination under vacuum and heat.', icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' },
  { step: '05', title: 'Framing & Junction Box', desc: 'Automated aluminum frame installation and IP68-rated junction box mounting with precision soldering robots.', icon: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' },
  { step: '06', title: 'Final Testing & Certification', desc: 'Flash simulator STC testing, insulation resistance, wet leakage, and visual inspection before packaging and shipment.', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4' },
]

const machines = [
  { name: 'PECVD Reactors', count: '12 Units', desc: 'Plasma-enhanced CVD for anti-reflection coating deposition' },
  { name: 'Screen Printers', count: '20 Units', desc: 'High-precision silver paste metallization printing systems' },
  { name: 'String Tabbers', count: '16 Units', desc: 'Automated cell stringing at 4,500 cells/hour throughput' },
  { name: 'Laminators', count: '8 Units', desc: 'Dual-chamber vacuum laminators with 99.99% EVA bond quality' },
  { name: 'Flash Testers', count: '10 Units', desc: 'IEC-class A solar simulators for STC power measurement' },
  { name: 'EL Cameras', count: '6 Units', desc: 'Electroluminescence imaging for defect detection' },
  { name: 'Framing Robots', count: '4 Units', desc: '6-axis robotic arms for automated aluminum frame installation' },
  { name: 'Cleanrooms', count: '3 Zones', desc: 'ISO Class 7 clean environments for cell processing' },
]

export default function Manufacturing() {
  const headerRef = useInView()
  const facilityRef = useInView()
  const processRef = useInView()
  const machineRef = useInView()
  const qcRef = useInView()

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* ── Header ── */}
      <section ref={headerRef} className="relative hex-bg-dark overflow-hidden page-header" style={{ background: '#0F1F3D' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 65% 45%, rgba(232,160,0,0.08), transparent 60%)' }}/>
        <div className="container relative z-10">
          <div className="reveal max-w-3xl">
            <span className="inline-block text-[#E8A000] text-sm font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Manufacturing</span>
            <h1 className="font-black uppercase leading-none text-white mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(52px, 6vw, 88px)' }}>
              Precision at<br/><span className="text-gradient-gold">Industrial Scale</span>
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Our Batam facility combines advanced automation with skilled craftsmanship to produce solar modules of uncompromising quality — at 2GW annual capacity.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: '#1E3A5F' }}/>
      </section>

      {/* ── Facility Overview ── */}
      <section ref={facilityRef} className="section-sm" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="reveal mb-12">
            <SectionTitle eyebrow="Our Facility" title="Built to Manufacture at Scale"
              subtitle="27,000 m² of state-of-the-art production space at Batam Executive Industrial Park, staffed by 500+ engineers and technicians."/>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { num: '27,000㎡', label: 'Total Factory Area', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10' },
              { num: '85', label: 'Production Machines', icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20' },
              { num: '500+', label: 'Skilled Employees', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75' },
              { num: '2 GW', label: 'Annual Capacity', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
            ].map(({ num, label, icon }, i) => (
              <div key={label} className="reveal text-center bg-white border border-[#E2E8F0] card-shadow hover:border-[#E8A000] transition-all duration-300"
                style={{ transitionDelay: `${i * 80}ms`, padding: '48px' }}>
                <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center"
                  style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid rgba(232,160,0,0.2)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5"><path d={icon}/></svg>
                </div>
                <div className="text-4xl font-black text-[#E8A000] leading-none mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{num}</div>
                <div className="text-xs text-[#475569] uppercase tracking-wider font-medium">{label}</div>
              </div>
            ))}
          </div>

          {/* Factory photo */}
          <div className="reveal relative overflow-hidden" style={{ border: '1px solid #E2E8F0', background: 'linear-gradient(135deg, #0F1F3D 0%, #1E3A5F 100%)' }}>
            <img
              src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&h=500&q=80"
              alt="Desun Solar manufacturing facility"
              className="w-full h-72 md:h-96 object-cover"
              onError={e => { e.target.style.opacity = '0' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(15,31,61,0.8) 0%, transparent 50%)' }}/>
            <div className="absolute left-8 top-1/2 -translate-y-1/2 max-w-sm">
              <div className="text-[#E8A000] text-xs font-bold tracking-[0.2em] uppercase mb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Batam Executive Industrial Park</div>
              <h3 className="text-4xl font-black text-white uppercase leading-none"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>27,000 m²<br/>World-Class Facility</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ── Production Process ── */}
      <section ref={processRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="reveal text-center mb-14">
            <SectionTitle eyebrow="Production Process" title="From Silicon to Solar Module"
              subtitle="A fully integrated 6-stage production process with automated quality checks at every step." center/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {processSteps.map(({ step, title, desc, icon }, i) => (
              <div key={step} className="reveal bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow group relative overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms`, padding: '48px' }}>
                <div className="absolute top-3 right-4 font-black text-7xl leading-none pointer-events-none"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", color: 'rgba(232,160,0,0.06)' }}>
                  {step}
                </div>
                <div className="w-11 h-11 flex items-center justify-center mb-5"
                  style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid rgba(232,160,0,0.25)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5"><path d={icon}/></svg>
                </div>
                <div className="text-[#E8A000] text-xs font-bold tracking-[0.15em] uppercase mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Step {step}</div>
                <h3 className="text-xl font-bold text-[#0F1F3D] uppercase mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Equipment ── */}
      <section ref={machineRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="reveal mb-14">
            <SectionTitle eyebrow="Equipment" title="85 State-of-the-Art Machines"
              subtitle="Fully-automated production lines for consistent quality and maximum output efficiency."/>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {machines.map(({ name, count, desc }, i) => (
              <div key={name} className="reveal bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow"
                style={{ transitionDelay: `${i * 70}ms`, padding: '48px' }}>
                <div className="text-2xl font-black text-[#E8A000] mb-0.5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{count}</div>
                <div className="text-[#0F1F3D] text-sm font-bold mb-2">{name}</div>
                <p className="text-[#475569] text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QC Section ── */}
      <section ref={qcRef} className="section" style={{ background: '#F7F9FC' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <SectionTitle eyebrow="Quality Control" title="Zero Defects. Zero Compromise."
                subtitle="Every module passes through 6 mandatory quality checkpoints before receiving our quality seal."/>
              <div className="space-y-3">
                {[
                  ['01', 'Incoming Material Inspection', 'All raw materials certified before entering production'],
                  ['02', 'In-Process Monitoring', 'Automated SPC monitoring at each production stage'],
                  ['03', 'EL Imaging', 'Electroluminescence defect detection on every module'],
                  ['04', 'Flash Testing (STC)', 'Power output verified at standard test conditions'],
                  ['05', 'Insulation & Hi-Pot Test', 'Electrical safety testing per IEC 61730 standard'],
                  ['06', 'Visual & Packaging Inspection', 'Final cosmetic and dimensional check before shipment'],
                ].map(([n, t, d]) => (
                  <div key={n} className="flex items-start gap-4 bg-white border border-[#E2E8F0] card-shadow" style={{ padding: '32px' }}>
                    <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-xs font-black text-white"
                      style={{ background: '#E8A000', fontFamily: "'Barlow Condensed', sans-serif" }}>{n}</span>
                    <div>
                      <div className="text-[#0F1F3D] text-sm font-semibold mb-0.5">{t}</div>
                      <div className="text-[#94A3B8] text-xs">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-right">
              <div className="bg-white border border-[#E2E8F0] card-shadow-lg" style={{ padding: '48px' }}>
                <div className="text-center mb-8">
                  <div className="text-6xl font-black text-[#E8A000]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>99.8%</div>
                  <div className="text-[#475569] text-sm uppercase tracking-wider">Pass Rate</div>
                </div>
                <div className="relative mx-auto mb-8" style={{ width: 200, height: 200 }}>
                  <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#E2E8F0" strokeWidth="12"/>
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#E8A000" strokeWidth="12"
                      strokeDasharray={`${2 * Math.PI * 80 * 0.998} ${2 * Math.PI * 80}`} strokeLinecap="round"/>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="1.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4"/>
                    </svg>
                    <div className="text-xs text-[#475569] mt-1 text-center">ISO<br/>Certified</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[['6','QC Checkpoints'],['100%','EL Tested'],['IEC 61215','Certified'],['25–30yr','Warranty']].map(([v,l]) => (
                    <div key={l} className="text-center bg-[#F7F9FC] border border-[#E2E8F0]" style={{ padding: '32px' }}>
                      <div className="text-xl font-black text-[#0F1F3D]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v}</div>
                      <div className="text-[10px] text-[#94A3B8] uppercase tracking-wider">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-sm" style={{ background: 'linear-gradient(135deg, #E8A000, #F0A500 50%, #E8713E)' }}>
        <div className="container text-center">
          <h2 className="text-5xl font-black uppercase text-white mb-4" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            Interested in Our Facility?
          </h2>
          <p className="text-white/80 mb-8 text-lg max-w-lg mx-auto">
            Schedule a factory visit or contact our team for OEM/ODM manufacturing inquiries.
          </p>
          <Button to="/contact" className="!bg-white !text-[#E8A000] hover:!bg-[#F7F9FC]" size="lg" arrow>
            Schedule a Visit
          </Button>
        </div>
      </section>
    </main>
  )
}
