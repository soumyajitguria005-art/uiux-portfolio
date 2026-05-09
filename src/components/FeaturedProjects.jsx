import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function FeaturedProjects() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected concepts with premium motion and layout."
          description="Modern project cards built around strong thumbnails, compact storytelling, and tactile hover states."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.article
                key={project.title}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#171717] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-[#7C4DFF]/50"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                  <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0,transparent_34%,rgba(255,255,255,0.12)_68%,transparent_100%)] opacity-80 transition duration-500 group-hover:scale-110" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                    Concept
                  </div>
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="grid h-28 w-28 place-items-center rounded-[2rem] border border-white/25 bg-black/20 text-white shadow-2xl backdrop-blur-xl transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-12 w-12" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#171717] to-transparent" />
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-[#7C4DFF] hover:text-white"
                  >
                    View Project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
