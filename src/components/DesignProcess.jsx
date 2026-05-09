import { motion } from 'framer-motion'
import { processSteps } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function DesignProcess() {
  return (
    <section id="process" className="px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Design Process"
          title="A clear path from insight to interactive prototype."
          description="Every project moves through a practical design flow that keeps decisions grounded, visual quality high, and handoff smooth."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-[#171717]"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span className="absolute right-6 top-6 text-sm font-semibold text-white/20">0{index + 1}</span>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7C4DFF]/15 text-[#A58AFF] shadow-[0_0_28px_rgba(124,77,255,0.18)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-500">{step.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DesignProcess
