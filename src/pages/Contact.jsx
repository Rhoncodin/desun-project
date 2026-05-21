import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useInView } from '../hooks/useInView'
import SectionTitle from '../components/ui/SectionTitle'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const contactInfo = [
  { icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6', title: 'Factory Address', lines: ['Batam Executive Industrial Park', 'Batam, Kepulauan Riau 29432', 'Indonesia'], color: '#16A34A' },
  { icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.57 3.37 2 2 0 0 1 3.54 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6.29 6.29l1.85-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z', title: 'Phone', lines: ['+6283161592323', 'Mon–Fri, 08:00–17:00 WIB'], color: '#2563EB' },
  { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6', title: 'Email', lines: ['info@desunsolarpow.com', 'sales@desunsolarpow.com', 'support@desunsolarpow.com'], color: '#E8A000' },
]

const subjects = ['Product Inquiry', 'Request Quotation', 'Technical Support', 'OEM/ODM Partnership', 'Factory Visit', 'Other']

const inputCls = 'w-full px-4 py-3 text-sm text-[#0F1F3D] bg-white outline-none transition-all duration-200 border border-[#E2E8F0]'

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const headerRef = useInView()
  const contentRef = useInView()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_company: form.company,
          from_email:   form.email,
          from_phone:   form.phone,
          subject:      form.subject,
          message:      form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setSent(true)
    } catch (err) {
      console.error('EmailJS error:', err)
      alert('Failed to send: ' + (err?.text || err?.message || JSON.stringify(err)))
    } finally {
      setLoading(false)
    }
  }
  const focusStyle = e => { e.target.style.borderColor = '#E8A000'; e.target.style.boxShadow = '0 0 0 3px rgba(232,160,0,0.12)' }
  const blurStyle = e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* ── Header ── */}
      <section ref={headerRef} className="relative hex-bg-dark overflow-hidden page-header" style={{ background: '#0F1F3D' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(232,160,0,0.08), transparent 60%)' }}/>
        <div className="container relative z-10">
          <div className="reveal max-w-3xl">
            <span className="inline-block text-[#E8A000] text-sm font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Contact Us</span>
            <h1 className="font-black uppercase leading-none text-white mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(52px, 6vw, 88px)' }}>
              Let's Start a<br/><span className="text-gradient-gold">Conversation</span>
            </h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Product inquiries, custom orders, or partnership opportunities — our team is ready to assist.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: '#1E3A5F' }}/>
      </section>

      {/* ── Contact cards ── */}
      <section className="section-sm" style={{ background: '#F7F9FC', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {contactInfo.map(({ icon, title, lines, color }, i) => (
              <div key={title} className="reveal bg-white border border-[#E2E8F0] hover:border-[#E8A000] transition-all duration-300 card-shadow hover:card-shadow-lg"
                style={{ transitionDelay: `${i * 100}ms`, padding: '48px' }}>
                <div className="w-12 h-12 flex items-center justify-center mb-5"
                  style={{ background: `${color}18`, border: `1px solid ${color}40` }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke={color}>
                    <path d={icon}/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F1F3D] uppercase mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{title}</h3>
                {lines.map((l, j) => <p key={j} className="text-[#475569] text-sm leading-relaxed">{l}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Map ── */}
      <section ref={contentRef} className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="reveal-left">
              <SectionTitle eyebrow="Send Message" title="Get in Touch"
                subtitle="Fill in the form and our team will respond within 1 business day."/>

              {sent ? (
                <div className="text-center bg-[#F7F9FC] border border-[#E8A000] card-shadow" style={{ padding: '40px' }}>
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center"
                    style={{ background: 'rgba(232,160,0,0.1)', border: '1px solid #E8A000' }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8A000" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  </div>
                  <h3 className="text-3xl font-black text-[#E8A000] uppercase mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Message Sent!</h3>
                  <p className="text-[#475569]">Thank you, <strong className="text-[#0F1F3D]">{form.name}</strong>. We'll respond to {form.email} within 1 business day.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', company: '', email: '', phone: '', subject: '', message: '' }) }}
                    className="mt-6 text-sm text-[#E8A000] hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[['name','Full Name',true,'text'],['company','Company Name',false,'text']].map(([name,label,req,type]) => (
                      <div key={name}>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-2">
                          {label} {req && <span className="text-[#E8A000]">*</span>}
                        </label>
                        <input type={type} name={name} value={form[name]} onChange={handleChange} required={req}
                          className={inputCls} onFocus={focusStyle} onBlur={blurStyle} placeholder={`Your ${label.toLowerCase()}`}/>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[['email','Email Address',true,'email'],['phone','Phone Number',false,'tel']].map(([name,label,req,type]) => (
                      <div key={name}>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-2">
                          {label} {req && <span className="text-[#E8A000]">*</span>}
                        </label>
                        <input type={type} name={name} value={form[name]} onChange={handleChange} required={req}
                          className={inputCls} onFocus={focusStyle} onBlur={blurStyle}/>
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-2">
                      Subject <span className="text-[#E8A000]">*</span>
                    </label>
                    <select name="subject" value={form.subject} onChange={handleChange} required
                      className={inputCls + ' cursor-pointer'} onFocus={focusStyle} onBlur={blurStyle}
                      style={{ background: 'white' }}>
                      <option value="">Select a subject</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-2">
                      Message <span className="text-[#E8A000]">*</span>
                    </label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                      placeholder="Tell us about your project or inquiry..."
                      className={inputCls + ' resize-none'} onFocus={focusStyle} onBlur={blurStyle}/>
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full py-4 text-base font-bold uppercase tracking-[0.1em] text-white transition-all duration-300"
                    style={{ background: loading ? '#94A3B8' : '#E8A000', cursor: loading ? 'not-allowed' : 'pointer' }}>
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                        </svg>
                        Sending...
                      </span>
                    ) : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>

            {/* Map + Hours */}
            <div className="reveal-right flex flex-col gap-6">
              {/* Map */}
              <div className="relative overflow-hidden flex-1 border border-[#E2E8F0] card-shadow" style={{ minHeight: '300px' }}>
                <svg viewBox="0 0 500 300" fill="none" className="w-full h-full" style={{ background: '#F7F9FC' }}>
                  {Array.from({length:10}).map((_,i) => <line key={`h${i}`} x1="0" y1={i*33} x2="500" y2={i*33} stroke="#E2E8F0" strokeWidth="0.8"/>)}
                  {Array.from({length:17}).map((_,i) => <line key={`v${i}`} x1={i*31} y1="0" x2={i*31} y2="300" stroke="#E2E8F0" strokeWidth="0.8"/>)}
                  <path d="M80,200 C100,180 140,160 180,155 C220,150 250,145 280,150 C310,155 340,165 370,170 C400,175 420,180 430,190 C440,200 435,215 420,220 C405,225 380,218 350,215 C320,212 290,218 260,220 C230,222 200,220 175,215 C150,210 120,215 100,210 C80,205 75,215 80,200z"
                    fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1"/>
                  <rect x="240" y="165" width="55" height="35" rx="2" fill="white" stroke="#E8A000" strokeWidth="1.5" opacity="0.9"/>
                  {Array.from({length:4}).map((_,i) => Array.from({length:3}).map((_,j) => (
                    <rect key={`${i}-${j}`} x={243+i*12} y={168+j*10} width="10" height="8" rx="0.5" fill="rgba(232,160,0,0.15)" stroke="#E8A000" strokeWidth="0.3"/>
                  )))}
                  <circle cx="267" cy="158" r="10" fill="#E8A000"/>
                  <circle cx="267" cy="158" r="4" fill="white"/>
                  <line x1="267" y1="168" x2="267" y2="174" stroke="#E8A000" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="267" cy="158" r="18" fill="none" stroke="#E8A000" strokeWidth="1" opacity="0.3"/>
                  <circle cx="267" cy="158" r="26" fill="none" stroke="#E8A000" strokeWidth="0.5" opacity="0.15"/>
                  <rect x="218" y="133" width="104" height="22" rx="3" fill="white" stroke="#E8A000" strokeWidth="1"/>
                  <text x="270" y="148" textAnchor="middle" fill="#E8A000" fontSize="9" fontFamily="Outfit" fontWeight="700">Desun Solar Power</text>
                  <text x="350" y="130" fill="#94A3B8" fontSize="10" fontFamily="Outfit">Batam, Indonesia</text>
                  <text x="80" y="255" fill="#CBD5E1" fontSize="11" fontFamily="Outfit">Strait of Singapore</text>
                  <g transform="translate(455,30)">
                    <circle cx="0" cy="0" r="18" fill="white" stroke="#E2E8F0"/>
                    <text x="0" y="-5" textAnchor="middle" fill="#E8A000" fontSize="9" fontFamily="Outfit" fontWeight="700">N</text>
                    <line x1="0" y1="-12" x2="0" y2="-3" stroke="#E8A000" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="0" y1="3" x2="0" y2="12" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round"/>
                  </g>
                </svg>
                <div className="absolute bottom-3 right-3 text-[10px] text-[#94A3B8] uppercase tracking-wider">
                  Batam Executive Industrial Park
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white border border-[#E2E8F0] card-shadow" style={{ padding: '48px' }}>
                <h4 className="text-[#E8A000] text-xs font-bold tracking-[0.2em] uppercase mb-4"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Business Hours</h4>
                {[['Monday – Friday','08:00 – 17:00 WIB'],['Saturday','08:00 – 13:00 WIB'],['Sunday & Holidays','Closed']].map(([day, time]) => (
                  <div key={day} className="flex justify-between items-center py-2.5" style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <span className="text-sm text-[#475569]">{day}</span>
                    <span className="text-sm font-semibold text-[#0F1F3D]">{time}</span>
                  </div>
                ))}
                <p className="text-xs text-[#94A3B8] mt-3">* Emergency technical support available 24/7 via email</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
