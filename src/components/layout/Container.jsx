import { cn } from '../../lib/utils'

const sizes = {
  narrow:  'max-w-content',
  default: 'max-w-wide',
  wide:    'max-w-section',
}

export function Container({ size = 'default', className, children, ...props }) {
  return (
    <div
      className={cn('mx-auto w-full px-6 md:px-10 lg:px-16', sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}
