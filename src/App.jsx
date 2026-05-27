import { Nav } from './components/patterns/Nav'
import { Section } from './components/layout/Section'
import { Container } from './components/layout/Container'
import { Button } from './components/ui/Button'
import { Badge } from './components/ui/Badge'
import { ProjectCard } from './components/patterns/ProjectCard'
import { BentoShowcase } from './components/patterns/BentoGrid'

const navLinks = [
  { href: '#tokens',     label: 'Tokens' },
  { href: '#typography', label: 'Type' },
  { href: '#components', label: 'Components' },
  { href: '#patterns',   label: 'Patterns' },
]

const palette = [
  { label: 'Background',    value: '#F8F6F2' },
  { label: 'Subtle BG',     value: '#F0EDE7' },
  { label: 'Surface',       value: '#FFFFFF' },
  { label: 'Border',        value: '#E5E2DC' },
  { label: 'Border Strong', value: '#CBC7BF' },
  { label: 'Text',          value: '#1C1917' },
  { label: 'Text Muted',    value: '#6B6460' },
  { label: 'Text Subtle',   value: '#A8A399' },
  { label: 'Accent',        value: '#8B6B3A' },
  { label: 'Accent Light',  value: '#F5EDDE' },
  { label: 'Accent Dark',   value: '#6B4F27' },
]

const sampleProjects = [
  {
    title: 'Brand Identity',
    description: 'Visual identity system for a fintech startup — logo, motion, and product design language.',
    tags: ['Branding', 'Motion', 'UI'],
    year: '2024',
  },
  {
    title: 'Design System',
    description: 'Component library and documentation for a B2B SaaS product used by 200+ teams.',
    tags: ['Systems', 'Figma', 'React'],
    year: '2024',
  },
  {
    title: 'Mobile App',
    description: 'iOS and Android redesign improving core task completion by 40% through research-led UX.',
    tags: ['Mobile', 'Research', 'Prototyping'],
    year: '2023',
  },
]

function Divider() {
  return (
    <Container>
      <hr className="border-border" />
    </Container>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      <Nav links={navLinks} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="pt-36 pb-section-lg">
        <Container>
          <div className="max-w-3xl">
            <Badge className="mb-6">Design System · v0.1</Badge>
            <h1 className="font-display text-display-2xl text-text mb-6">
              A system built<br />for clarity.
            </h1>
            <p className="font-sans text-body-lg text-text-muted max-w-xl mb-10">
              Tokens, components, and patterns for a minimal, expressive portfolio.
              Built with React and Tailwind.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="primary" size="lg">View Work</Button>
              <Button variant="secondary" size="lg">About</Button>
            </div>
          </div>
        </Container>
      </section>

      <Divider />

      {/* ── Color Tokens ─────────────────────────────────── */}
      <Section id="tokens">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-8">
          Color Tokens
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {palette.map(color => (
            <div key={color.label} className="space-y-2">
              <div
                className="h-12 rounded-lg border border-border/60"
                style={{ backgroundColor: color.value }}
              />
              <div>
                <p className="font-sans text-label-md text-text">{color.label}</p>
                <p className="font-mono text-label-sm text-text-subtle">{color.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Divider />

      {/* ── Typography ───────────────────────────────────── */}
      <Section id="typography">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-10">
          Typography
        </p>
        <div className="space-y-10">

          <div className="space-y-6">
            {[
              { label: 'display-2xl · Fraunces 300', className: 'font-display text-display-2xl', sample: 'The quick brown fox' },
              { label: 'display-xl · Fraunces 300',  className: 'font-display text-display-xl',  sample: 'Minimal, expressive, precise.' },
              { label: 'display-lg · Fraunces 400',  className: 'font-display text-display-lg',  sample: 'Design with intention' },
              { label: 'display-md · Fraunces 400',  className: 'font-display text-display-md',  sample: 'Thoughtful craft at every scale' },
              { label: 'display-sm · Fraunces 500',  className: 'font-display text-display-sm',  sample: 'Section heading, card title' },
            ].map(({ label, className, sample }) => (
              <div key={label}>
                <span className="font-sans text-label-sm text-text-subtle block mb-1">{label}</span>
                <p className={`${className} text-text`}>{sample}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8 space-y-5">
            <div>
              <span className="font-sans text-label-sm text-text-subtle block mb-1">body-lg · Inter 400</span>
              <p className="font-sans text-body-lg text-text-muted max-w-xl">
                Great design isn't about decoration — it's about removing everything that doesn't serve
                the idea. Body text set at 1.125rem with a generous 1.75 line-height.
              </p>
            </div>
            <div>
              <span className="font-sans text-label-sm text-text-subtle block mb-1">body-md · Inter 400</span>
              <p className="font-sans text-body-md text-text-muted max-w-xl">
                Supporting body text at 1rem. Used for secondary descriptions, captions, and longer
                prose where the display size would dominate too strongly.
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-8 space-y-2">
            <span className="font-sans text-label-sm text-text-subtle block mb-3">Labels & UI</span>
            <p className="font-sans text-label-lg text-text">Label Large — Navigation, CTAs, body emphasis</p>
            <p className="font-sans text-label-md text-text-muted uppercase tracking-wider">Label Medium — Tags, metadata, secondary UI</p>
            <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest">Label Small — Section overlines, timestamps</p>
          </div>

        </div>
      </Section>

      <Divider />

      {/* ── Components ───────────────────────────────────── */}
      <Section id="components">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-10">
          Components
        </p>

        <div className="space-y-12">

          <div>
            <p className="font-sans text-label-md text-text-muted uppercase tracking-wider mb-5">Buttons — Variants</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="accent">Accent</Button>
            </div>
          </div>

          <div>
            <p className="font-sans text-label-md text-text-muted uppercase tracking-wider mb-5">Buttons — Sizes</p>
            <div className="flex flex-wrap items-end gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          <div>
            <p className="font-sans text-label-md text-text-muted uppercase tracking-wider mb-5">Badges</p>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Default</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="solid">Solid</Badge>
            </div>
          </div>

        </div>
      </Section>

      <Divider />

      {/* ── Patterns ─────────────────────────────────────── */}
      <Section id="patterns">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-10">
          Patterns — Project Cards
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProjects.map(project => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Divider />

      {/* ── Bento Layout ─────────────────────────────────── */}
      <Section id="bento">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-10">
          Patterns — Bento Grid
        </p>
        <BentoShowcase />
      </Section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-border py-10">
        <Container>
          <div className="flex items-center justify-between">
            <p className="font-sans text-body-sm text-text-subtle">Portfolio Design System</p>
            <p className="font-sans text-label-sm text-text-subtle uppercase tracking-wider">v0.1</p>
          </div>
        </Container>
      </footer>

    </div>
  )
}
