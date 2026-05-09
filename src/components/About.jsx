import { motion } from 'framer-motion'
import { BadgeCheck, Box, Compass } from 'lucide-react'
import profilePhoto from '../assets/soumyajit-profile.jpeg'
import SectionHeader from './SectionHeader'

const highlights = [
  { label: 'Clean Systems', icon: Box },
  { label: 'User First', icon: Compass },
  { label: 'Premium Finish', icon: BadgeCheck },
]

function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About"
          title="Minimal interfaces with a strong product backbone."
          description="I am a UI/UX designer focused on modern interfaces, clear journeys, and smooth experiences that help digital products feel confident and easy to use."
        />

        <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-[#171717]/80 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-10"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xl leading-9 text-zinc-300">
              My design approach balances visual clarity with practical usability. I create responsive web and mobile interfaces with thoughtful spacing, strong typography, reusable components, and interaction details that make products feel alive.
            </p>
            <p className="mt-6 text-base leading-8 text-zinc-500">
              The philosophy is simple: remove friction, elevate the essentials, and design every screen with a clear reason to exist.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.label}
                    className="group rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#7C4DFF]/40 hover:bg-[#7C4DFF]/10"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#7C4DFF]/15 text-[#A58AFF] transition duration-300 group-hover:shadow-[0_0_32px_rgba(124,77,255,0.36)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{item.label}</h3>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            className="relative min-h-[32rem]"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="absolute -left-10 top-10 h-56 w-56 rounded-full bg-[#7C4DFF]/30 blur-[90px]" />
            <div className="absolute bottom-0 right-6 h-48 w-48 rounded-full bg-cyan-400/15 blur-[80px]" />

            <motion.div
              className="relative mx-auto h-full max-w-[29rem] rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-3 shadow-[0_0_80px_rgba(124,77,255,0.22)] backdrop-blur-2xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="relative h-full min-h-[30rem] overflow-hidden rounded-[2rem] bg-[#171717]">
                <img
                  src={profilePhoto}
                  alt="Soumyajit Guria"
                  className="h-full min-h-[30rem] w-full object-cover object-[50%_32%] transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(15,15,15,0.9)_100%)]" />
                <div className="absolute inset-x-5 bottom-5 rounded-3xl border border-white/10 bg-[#0F0F0F]/65 p-5 backdrop-blur-2xl">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#A58AFF]">UI/UX Designer</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Soumyajit Guria</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">Modern interfaces, responsive layouts, and clean product experiences.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -left-2 top-8 hidden rounded-2xl border border-white/10 bg-[#171717]/80 px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/30 backdrop-blur-xl sm:block"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Figma
            </motion.div>
            <motion.div
              className="absolute -right-2 top-28 hidden rounded-2xl border border-[#7C4DFF]/35 bg-[#7C4DFF]/20 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(124,77,255,0.25)] backdrop-blur-xl sm:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Web UI
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
