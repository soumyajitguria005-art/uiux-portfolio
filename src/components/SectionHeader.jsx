import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const centered = align === 'center'

  return (
    <motion.div
      className={centered ? 'mx-auto mb-12 max-w-3xl text-center' : 'mb-10 max-w-2xl'}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#9B7BFF]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-zinc-400 sm:text-lg">{description}</p>}
    </motion.div>
  )
}

export default SectionHeader
