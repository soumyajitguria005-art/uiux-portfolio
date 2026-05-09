import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { contactLinks } from '../data/portfolio'
import GlowButton from './GlowButton'
import SectionHeader from './SectionHeader'

function Contact() {
  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#171717] p-7 shadow-[0_0_90px_rgba(124,77,255,0.18)] sm:p-10 lg:p-14">
          <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#7C4DFF]/25 blur-[100px]" />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <SectionHeader
                align="left"
                eyebrow="Hire Me"
                title="Let us build a premium digital experience."
                description="Reach me directly through Gmail, LinkedIn, or WhatsApp for UI/UX design projects, portfolio work, and modern product interfaces."
              />
              <GlowButton href="mailto:soumyajit.design@gmail.com">
                Hire Me
              </GlowButton>
            </div>

            <div className="grid gap-4">
              {contactLinks.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#7C4DFF]/45 hover:bg-white/[0.07]"
                    initial={{ opacity: 0, x: 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#7C4DFF]/15 text-[#A58AFF]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-zinc-500">{link.label}</span>
                        <span className="block truncate text-base font-semibold text-white">{link.value}</span>
                      </span>
                    </span>
                    <Send className="h-4 w-4 shrink-0 text-zinc-500 transition duration-300 group-hover:translate-x-1 group-hover:text-white" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
