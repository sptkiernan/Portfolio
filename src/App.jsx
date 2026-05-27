import { Nav } from './components/patterns/Nav'
import { Container } from './components/layout/Container'
import { Button } from './components/ui/Button'
import { Badge } from './components/ui/Badge'
import { ProjectCard } from './components/patterns/ProjectCard'

const navLinks = [
  { href: '#work',    label: 'Work' },
  { href: '#about',   label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const stats = [
  { value: '5+', label: 'Years experience' },
  { value: '24', label: 'Projects shipped' },
  { value: '12', label: 'Happy clients' },
  { value: '3',  label: 'Design awards' },
]

const projects = [
  {
    title: 'Helix Design System',
    description: 'Comprehensive component library and documentation for a B2B SaaS platform. Adopted by 6 engineering teams, reducing design debt by 60%.',
    tags: ['Systems', 'Figma', 'React'],
    year: '2024',
  },
  {
    title: 'Bloom Health Platform',
    description: 'End-to-end redesign of a telehealth product serving 200K patients. Led research, prototyping, and three rounds of usability testing.',
    tags: ['Healthcare', 'Research', 'UX'],
    year: '2023',
  },
  {
    title: 'Cartify E-commerce',
    description: 'Checkout flow redesign for a D2C brand — 7 friction points identified and resolved, lifting conversion by 18% through A/B testing.',
    tags: ['E-commerce', 'CRO', 'UI'],
    year: '2023',
  },
]

const disciplines = [
  'Product Design',
  'UX Research',
  'Design Systems',
  'Interaction Design',
  'Visual Design',
  'Front-end Development',
]

const experience = [
  { role: 'Senior Product Designer', company: 'Meridian Studio', period: '2022 – Now' },
  { role: 'Product Designer',        company: 'Beacon Labs',      period: '2020 – 2022' },
  { role: 'UX / UI Designer',        company: 'Freelance',        period: '2019 – 2020' },
]

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M1 7h12M7 1l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PhoneMockup() {
  return (
    <div className="w-36 h-60 rounded-2xl border border-accent/20 bg-white/70 shadow-elevated flex flex-col p-4 gap-2.5">
      <div className="w-8 h-1 rounded-full bg-accent/25 mx-auto" />
      <div className="h-1.5 rounded-full bg-border" />
      <div className="h-1.5 rounded-full bg-border w-3/4" />
      <div className="flex-1 rounded-xl bg-accent-light/70 mt-1" />
      <div className="h-1.5 rounded-full bg-border" />
      <div className="h-1.5 rounded-full bg-border w-1/2" />
      <div className="h-8 rounded-lg bg-accent/15 mt-1" />
    </div>
  )
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      <Nav name="Sean Kiernan" links={navLinks} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="min-h-screen flex flex-col justify-between pt-28 pb-section">
        <Container>
          <div className="max-w-4xl pt-10">
            <Badge variant="accent" className="mb-8">Available for new projects</Badge>
            <h1 className="font-display text-display-2xl text-text mb-5 leading-none">
              Sean<br />Kiernan.
            </h1>
            <p className="font-sans text-body-lg text-text-muted mb-2">
              Product Designer — San Francisco
            </p>
            <p className="font-sans text-body-lg text-text-muted max-w-lg mb-10">
              I design digital products that are clear, considered, and crafted with care.
              Open to full-time roles and select freelance projects.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button href="#work"    variant="primary"   size="lg">View Work</Button>
              <Button href="#contact" variant="secondary" size="lg">Say Hello</Button>
            </div>
          </div>
        </Container>

        <Container>
          <div className="border-t border-border pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="font-display text-display-md text-text mb-1">{stat.value}</p>
                <p className="font-sans text-body-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Work ─────────────────────────────────────────── */}
      <section id="work" className="py-section border-t border-border">
        <Container>
          <div className="flex items-baseline justify-between mb-12">
            <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest">
              Selected Work
            </p>
            <a
              href="#"
              className="font-sans text-label-md text-text-muted hover:text-text transition-colors duration-200 flex items-center gap-1.5"
            >
              <span>View all</span>
              <Arrow />
            </a>
          </div>

          {/* Featured project */}
          <a
            href="#"
            className="group block bg-bg-surface border border-border rounded-2xl overflow-hidden mb-5 transition-all duration-300 ease-smooth hover:shadow-hover hover:-translate-y-0.5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">
              <div className="p-8 lg:p-12 flex flex-col justify-between min-h-[360px]">
                <div>
                  <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-5">
                    Fintech · Mobile · 2024
                  </p>
                  <h3 className="font-display text-display-lg text-text mb-4 group-hover:text-accent transition-colors duration-200">
                    Finova Banking App
                  </h3>
                  <p className="font-sans text-body-md text-text-muted mb-6 max-w-md">
                    A complete UX overhaul of a mobile banking platform serving 800K users.
                    Reduced support tickets by 40% and lifted daily active usage by 28% through
                    research-led redesign of core flows.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['UX Research', 'Mobile', 'Design System', 'Prototyping'].map(tag => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex items-center gap-1.5 font-sans text-label-md text-text-muted group-hover:text-text transition-colors duration-200">
                  <span>View case study</span>
                  <Arrow />
                </div>
              </div>

              <div
                className="min-h-[260px] lg:min-h-0 flex items-center justify-center p-12"
                style={{ background: 'linear-gradient(150deg, #F0EDE7 0%, #F5EDDE 100%)' }}
              >
                <PhoneMockup />
              </div>
            </div>
          </a>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.map(project => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="py-section border-t border-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-6">
                About
              </p>
              <h2 className="font-display text-display-lg text-text mb-8">
                Designing at the intersection of clarity and craft.
              </h2>
              <div className="space-y-5 font-sans text-body-md text-text-muted">
                <p>
                  I'm Sean, a product designer with 5+ years of experience building digital products
                  across fintech, healthcare, and e-commerce. I care deeply about the space between
                  a user's intention and an interface's response — that's where most products succeed
                  or fail.
                </p>
                <p>
                  My background spans both design and front-end development, giving me a practical
                  lens on what's buildable and how to communicate clearly with engineering teams.
                  I've led projects from 0-to-1 discovery all the way through to shipped product.
                </p>
                <p>
                  When I'm not designing, I'm usually hiking trails near the Bay Area, reading about
                  cognitive psychology, or tinkering on a side project.
                </p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-5">
                  Disciplines
                </p>
                <ul className="space-y-3">
                  {disciplines.map(d => (
                    <li key={d} className="flex items-center gap-3 font-sans text-body-md text-text">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-5">
                  Experience
                </p>
                <div className="space-y-5">
                  {experience.map(e => (
                    <div key={e.company} className="flex items-start justify-between gap-4 pb-5 border-b border-border last:border-0 last:pb-0">
                      <div>
                        <p className="font-sans text-body-md text-text font-medium">{e.role}</p>
                        <p className="font-sans text-body-sm text-text-muted">{e.company}</p>
                      </div>
                      <p className="font-sans text-label-md text-text-subtle shrink-0 mt-0.5">
                        {e.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className="py-section-lg border-t border-border">
        <Container size="narrow">
          <div className="text-center">
            <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest mb-6">
              Get in touch
            </p>
            <h2 className="font-display text-display-xl text-text mb-6">
              Let's work<br />together.
            </h2>
            <p className="font-sans text-body-lg text-text-muted max-w-md mx-auto mb-10">
              Currently taking on select projects for 2025. Whether it's a full product redesign,
              a design system, or a quick audit — I'd love to hear what you're working on.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Button href="mailto:hello@seankiernan.com" variant="primary" size="lg">
                Send a message
              </Button>
              <Button href="#" variant="ghost" size="lg">
                LinkedIn
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-border py-10">
        <Container>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="font-sans text-body-sm text-text-subtle">© 2025 Sean Kiernan</p>
            <div className="flex items-center gap-6">
              {['LinkedIn', 'Dribbble', 'GitHub'].map(link => (
                <a
                  key={link}
                  href="#"
                  className="font-sans text-label-md text-text-subtle hover:text-text transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </footer>
    </div>
  )
}
