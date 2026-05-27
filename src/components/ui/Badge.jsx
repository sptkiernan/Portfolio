import { cn } from '../../lib/utils'

const variants = {
  default: 'bg-bg-subtle text-text-muted border border-border',
  accent:  'bg-accent-light text-accent-dark border border-accent/20',
  solid:   'bg-text text-text-inverse',
}

export function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-sans text-label-sm uppercase tracking-widest px-2.5 py-1 rounded-sm',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
