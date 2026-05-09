import {
  Aperture,
  BriefcaseBusiness,
  Frame,
  Gamepad2,
  Headphones,
  Layers3,
  LayoutGrid,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PenTool,
  Search,
  Shirt,
  Sparkles,
  Smartphone,
  WandSparkles,
  Workflow,
} from 'lucide-react'

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const skills = [
  { title: 'UI Design', icon: Palette, detail: 'Polished visual systems for premium web and mobile products.' },
  { title: 'UX Design', icon: Workflow, detail: 'User flows, journeys, and product logic that feel effortless.' },
  { title: 'Figma', icon: Aperture, detail: 'Scalable components, variants, design systems, and handoff files.' },
  { title: 'Responsive Design', icon: MonitorSmartphone, detail: 'Interfaces crafted to feel native from phone to desktop.' },
  { title: 'Mobile UI', icon: Smartphone, detail: 'App screens with clear hierarchy and fast interaction patterns.' },
  { title: 'Web Design', icon: LayoutGrid, detail: 'Modern websites with conversion-focused structure and rhythm.' },
  { title: 'Prototyping', icon: WandSparkles, detail: 'Clickable prototypes that validate motion, states, and flow.' },
]

export const projects = [
  {
    title: 'Music Streaming App UI',
    description: 'A sleek listening experience with smart discovery, immersive album art, and fluid player states.',
    tags: ['Mobile UI', 'Figma', 'Prototype'],
    icon: Headphones,
    gradient: 'from-[#7C4DFF] via-[#FF4ECD] to-[#00D1FF]',
  },
  {
    title: 'Fashion E-Commerce App',
    description: 'A premium shopping journey focused on editorial browsing, fast filtering, and confident checkout.',
    tags: ['UX Flow', 'E-Commerce', 'Responsive'],
    icon: Shirt,
    gradient: 'from-[#F97316] via-[#EC4899] to-[#7C4DFF]',
  },
  {
    title: 'Gaming Landing Page',
    description: 'A high-energy launch page with cinematic sections, bold visual direction, and conversion CTAs.',
    tags: ['Web Design', 'Motion', 'Landing'],
    icon: Gamepad2,
    gradient: 'from-[#22C55E] via-[#00D1FF] to-[#7C4DFF]',
  },
  {
    title: 'AI Chat Interface',
    description: 'A focused productivity chat UI with thread organization, prompt tools, and calm assistant states.',
    tags: ['Product UI', 'AI', 'Dashboard'],
    icon: Sparkles,
    gradient: 'from-[#7C4DFF] via-[#06B6D4] to-[#A3E635]',
  },
]

export const processSteps = [
  { title: 'Research', icon: Search, detail: 'Understand users, goals, competitors, and the product context.' },
  { title: 'Wireframing', icon: Frame, detail: 'Shape hierarchy, flows, and content structure before visual polish.' },
  { title: 'UI Design', icon: Layers3, detail: 'Create a refined visual system with reusable components and states.' },
  { title: 'Prototype', icon: PenTool, detail: 'Test interactions, transitions, and handoff-ready user journeys.' },
]

export const contactLinks = [
  { label: 'Gmail', value: 'soumyajitguria005@gmail.com', href: 'mailto:soumyajitguria005@gmail.com', icon: Mail },
  { label: 'LinkedIn', value: 'www.linkedin.com/in/soumyajit005', href: 'https://www.linkedin.com/in/soumyajit005', icon: BriefcaseBusiness },
  { label: 'WhatsApp', value: '+91 8967054218', href: 'https://wa.me/918967054218', icon: MessageCircle },
]
