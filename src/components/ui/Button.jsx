import { Link } from 'react-router-dom'

const base = 'inline-flex items-center gap-2 font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap'

const variants = {
  primary: 'bg-[#E8A000] text-white hover:bg-[#F0A500] hover:shadow-[0_4px_24px_rgba(232,160,0,0.45)]',
  outline: 'border-2 border-[#E8A000] text-[#E8A000] hover:bg-[#E8A000] hover:text-white',
  ghost: 'text-[#0F1F3D] hover:text-[#E8A000]',
  'ghost-dark': 'text-white hover:text-[#E8A000]',
}

const sizes = {
  sm: 'px-5 py-2 text-sm',
  md: 'px-7 py-3 text-base',
  lg: 'px-9 py-4 text-lg',
}

export default function Button({ children, variant = 'primary', size = 'md', to, href, arrow, className = '', ...props }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </>
  )

  if (to) return <Link to={to} className={cls}>{content}</Link>
  if (href) return <a href={href} className={cls} {...props}>{content}</a>
  return <button className={cls} {...props}>{content}</button>
}
