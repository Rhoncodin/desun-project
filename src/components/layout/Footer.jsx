import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/contact', label: 'Contact' },
]

const products = [
  'Monocrystalline PERC',
  'Bifacial Module',
  'Half-Cell Module',
  'HJT Module',
  'TOPCon Module',
  'Polycrystalline',
]

export default function Footer() {
  return (
    <footer style={{ background: '#04060D', borderTop: '1px solid #1A2540' }}>
      {/* Main footer */}
      <div className="container section-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 rounded-sm" style={{ background: '#F0A500' }}/>
                <svg viewBox="0 0 40 40" fill="none" className="absolute inset-0 w-full h-full">
                  <circle cx="20" cy="20" r="7" fill="#04060D"/>
                  {[0,45,90,135,180,225,270,315].map(deg => (
                    <line key={deg} x1="20" y1="20"
                      x2={20+14*Math.cos(deg*Math.PI/180)}
                      y2={20+14*Math.sin(deg*Math.PI/180)}
                      stroke="#04060D" strokeWidth="2.5" strokeLinecap="round"/>
                  ))}
                </svg>
              </div>
              <div>
                <div className="text-xl font-black text-white leading-none tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>DESUN</div>
                <div className="text-[10px] text-[#F0A500] tracking-[0.15em] uppercase font-medium">Solar Power</div>
              </div>
            </Link>
            <p className="text-[#5A6A8A] text-sm leading-relaxed mb-6">
              Premium solar PV module manufacturer delivering clean energy solutions from Batam, Indonesia to the world.
            </p>
            <div className="flex gap-3">
              {['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
                'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
                'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4'
              ].map((d, i) => (
                <a key={i} href="#" className="w-9 h-9 flex items-center justify-center border border-[#1A2540] hover:border-[#F0A500] hover:text-[#F0A500] text-[#5A6A8A] transition-colors duration-200">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d={d}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.12em] text-sm mb-5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-[#5A6A8A] hover:text-[#F0A500] text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#F0A500] rounded-full" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.12em] text-sm mb-5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Products
            </h4>
            <ul className="space-y-3">
              {products.map(p => (
                <li key={p}>
                  <Link to="/products" className="text-[#5A6A8A] hover:text-[#F0A500] text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#F0A500] rounded-full" />
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.12em] text-sm mb-5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              {[
                { icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6', text: 'Batam Executive Industrial Park, Batam, Kepulauan Riau, Indonesia' },
                { icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.57 3.37 2 2 0 0 1 3.54 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6.29 6.29l1.85-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z', text: '+62 778 000 0000' },
                { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6', text: 'info@desunsolarpow.com' },
              ].map(({ icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="1.5" className="mt-0.5 shrink-0">
                    <path d={icon}/>
                  </svg>
                  <span className="text-[#5A6A8A] text-sm leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #1A2540' }}>
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#3A4A5A] text-sm">
            © {new Date().getFullYear()} Desun Solar Power. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Use', 'Certifications'].map(t => (
              <a key={t} href="#" className="text-[#3A4A5A] hover:text-[#F0A500] text-xs transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
