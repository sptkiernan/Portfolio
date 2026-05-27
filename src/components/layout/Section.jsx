import { cn } from '../../lib/utils'
import { Container } from './Container'

const sizes = {
  sm:      'py-section-sm',
  default: 'py-section',
  lg:      'py-section-lg',
}

export function Section({ size = 'default', containerSize, className, children, ...props }) {
  return (
    <section className={cn(sizes[size], className)} {...props}>
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  )
}
