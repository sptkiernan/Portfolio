import { cn } from '../../lib/utils'
import { Badge } from '../ui/Badge'

const spans = {
  '1x1': 'col-span-1 row-span-1',
  '2x1': 'col-span-2 row-span-1',
  '1x2': 'col-span-1 row-span-2',
  '2x2': 'col-span-2 row-span-2',
}

export function BentoCell({ span = '1x1', accent = false, className, children }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border p-6 md:p-8',
        'transition-all duration-300 ease-smooth',
        'hover:shadow-elevated hover:-translate-y-0.5',
        accent ? 'bg-accent text-white border-accent-dark' : 'bg-bg-surface',
        spans[span],
        className
      )}
    >
      {children}
    </div>
  )
}

export function BentoGrid({ className, children }) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4',
        className
      )}
    >
      {children}
    </div>
  )
}

export function BentoShowcase() {
  return (
    <BentoGrid>
      <BentoCell span="2x2" className="flex flex-col justify-between">
        <div>
          <Badge className="mb-4">Featured</Badge>
          <h3 className="font-display text-display-lg text-text mb-3">Brand Redesign</h3>
          <p className="font-sans text-body-sm text-text-muted max-w-xs">
            Full identity system for a 40-person fintech startup. Logo, motion, product UI, and design system.
          </p>
        </div>
        <div className="flex items-center gap-1.5 font-sans text-label-md text-text-muted hover:text-text transition-colors duration-200 w-fit">
          <span>View project</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </BentoCell>

      <BentoCell span="1x1" accent className="flex flex-col justify-between">
        <p className="font-sans text-label-sm uppercase tracking-widest text-white/60">Discipline</p>
        <p className="font-display text-display-md text-white">UX Research</p>
      </BentoCell>

      <BentoCell span="1x1" className="flex flex-col justify-between">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest">Experience</p>
        <p className="font-display text-display-lg text-text">5 yrs</p>
      </BentoCell>

      <BentoCell span="1x2" className="flex flex-col justify-between">
        <div>
          <Badge className="mb-4">2024</Badge>
          <h3 className="font-display text-display-md text-text mb-2">Mobile App</h3>
          <p className="font-sans text-body-sm text-text-muted">
            iOS redesign improving task completion by 40%.
          </p>
        </div>
        <div className="flex items-center gap-1.5 font-sans text-label-md text-text-muted hover:text-text transition-colors duration-200 w-fit">
          <span>View project</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </BentoCell>

      <BentoCell span="1x1" className="flex flex-col justify-between">
        <p className="font-sans text-label-sm text-text-subtle uppercase tracking-widest">Projects</p>
        <p className="font-display text-display-lg text-text">24+</p>
      </BentoCell>

      <BentoCell span="1x1" className="flex items-center justify-center">
        <p className="font-display text-display-md text-text-muted italic">
          "Details are not details. They make the design."
        </p>
      </BentoCell>
    </BentoGrid>
  )
}
