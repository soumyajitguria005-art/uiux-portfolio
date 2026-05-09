import { motion } from 'framer-motion'
import { Layers3, MousePointer2, Sparkles } from 'lucide-react'
import GlowButton from './GlowButton'

const cardMotion = {
  animate: (delay) => ({
    y: [0, -18, 0],
    rotate: [0, 2, 0],
    transition: { duration: 5.5, delay, repeat: Infinity, ease: 'easeInOut' },
  }),
}

function FloatingCard({ className, icon: Icon, title, value, delay }) {
  return (
    <motion.div
      className={`absolute hidden rounded-3xl border border-white/10 bg-[#171717]/75 p-4 text-left shadow-2xl shadow-black/30 backdrop-blur-2xl sm:block ${className}`}
      custom={delay}
      variants={cardMotion}
      animate="animate"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C4DFF]/15 text-[#A58AFF]">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">{title}</p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </motion.div>
  )
}

function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 sm:px-8 lg:px-10">
      <motion.div
        className="absolute left-1/2 top-24 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#7C4DFF]/25 blur-[130px]"
        animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-400/15 blur-[110px]"
        animate={{ x: [0, -40, 0], y: [0, 35, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,77,255,0.2),transparent_36%),linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:auto,64px_64px,64px_64px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-[#A58AFF]" />
            UI/UX Designer Portfolio
          </div>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            Designing Modern Digital Experiences
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            I craft clean, futuristic interfaces that blend product strategy, interaction design, and premium visual systems for web and mobile experiences.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <GlowButton href="#projects">View Projects</GlowButton>
            <GlowButton href="#contact" variant="secondary">
              Hire Me
            </GlowButton>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto h-[34rem] w-full max-w-[34rem]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: 'easeOut' }}
        >
          <div className="absolute inset-6 rounded-[2rem] border border-white/10 bg-[#171717]/55 shadow-[0_0_80px_rgba(124,77,255,0.22)] backdrop-blur-2xl" />
          <div className="absolute inset-14 rounded-[2rem] bg-[linear-gradient(135deg,rgba(124,77,255,0.9),rgba(0,209,255,0.55),rgba(255,78,205,0.74))] p-px">
            <div className="h-full rounded-[2rem] bg-[#111111]/90 p-5">
              <div className="mb-5 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="grid gap-4">
                <div className="h-28 rounded-3xl bg-white/[0.07] p-4">
                  <div className="h-4 w-24 rounded-full bg-white/20" />
                  <div className="mt-4 h-3 w-full rounded-full bg-white/10" />
                  <div className="mt-3 h-3 w-3/4 rounded-full bg-white/10" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-36 rounded-3xl bg-[#7C4DFF]/25" />
                  <div className="h-36 rounded-3xl bg-cyan-400/20" />
                </div>
                <div className="h-16 rounded-3xl bg-white/[0.07]" />
              </div>
            </div>
          </div>
          <FloatingCard className="left-0 top-10 w-44" icon={Layers3} title="System" value="42 Components" delay={0} />
          <FloatingCard className="bottom-16 right-0 w-48" icon={MousePointer2} title="Prototype" value="18 Flows" delay={0.8} />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
