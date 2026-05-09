import { ArrowRight } from 'lucide-react'

function GlowButton({ children, href, variant = 'primary', icon = true }) {
  const base =
    'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F]'

  const styles =
    variant === 'primary'
      ? 'bg-[#7C4DFF] text-white shadow-[0_0_35px_rgba(124,77,255,0.42)] hover:-translate-y-1 hover:bg-[#8D63FF] hover:shadow-[0_0_48px_rgba(124,77,255,0.64)]'
      : 'border border-white/15 bg-white/[0.04] text-white backdrop-blur-xl hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]'

  return (
    <a className={`${base} ${styles}`} href={href}>
      {children}
      {icon && <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />}
    </a>
  )
}

export default GlowButton
