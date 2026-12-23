import { cn } from '@/lib/utils'
import type { SectionProps } from '@/types'

export function Section({
  children,
  className,
  id,
  background = 'primary',
  padding = 'normal',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative',
        {
          'bg-background-primary': background === 'primary',
          'bg-background-secondary': background === 'secondary',
          'bg-background-dark text-white': background === 'dark',
          'py-section': padding === 'normal',
          'py-section-small': padding === 'small',
        },
        className
      )}
    >
      {children}
    </section>
  )
}
