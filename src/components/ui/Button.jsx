import { cn } from '../../lib/utils'

const variants = {
  primary:   'bg-text text-text-inverse hover:bg-text/90',
  secondary: 'bg-transparent border border-border-strong text-text hover:border-text hover:bg-bg-subtle',
  ghost:     'bg-transparent text-text-muted hover:text-text hover:bg-bg-subtle',
  accent:    'bg-accent text-white hover:bg-accent-dark',
}

const sizes = {
  sm: 'px-4 py-1.5 text-label-md rounded',
  md: 'px-5 py-2.5 text-label-lg rounded-md',
  lg: 'px-7 py-3.5 text-body-sm rounded-lg',
}

export function Button({ variant = 'primary', size = 'md', href, className, children, ...props }) {
  const classes = cn(
    'inline-flex items-center gap-2 font-sans font-medium tracking-tight',
    'transition-all duration-200 ease-smooth',
    'active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    className
  )

  if (href) {
    return <a href={href} className={classes}>{children}</a>
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
