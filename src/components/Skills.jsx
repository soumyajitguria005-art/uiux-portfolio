import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Skills() {
  return (
    <section id="skills" className="px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="Capabilities for polished digital products."
          description="A focused toolkit for transforming raw ideas into interfaces that are usable, memorable, and ready for handoff."
        />

        <div className="grid auto-rows-[minmax(15rem,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            const featured = index === 0 || index === 1
            return (
              <motion.article
                key={skill.title}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#171717] p-6 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-[#7C4DFF]/50 ${
                  featured ? 'lg:col-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#7C4DFF]/15 blur-3xl transition duration-300 group-hover:bg-[#7C4DFF]/30" />
                <div className="relative">
                  <div className="mb-8 flex h-13 w-13 items-center justify-center rounded-2xl bg-white/[0.06] text-[#A58AFF]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{skill.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-500">{skill.detail}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
