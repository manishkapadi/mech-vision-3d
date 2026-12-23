import { cn } from '@/lib/utils'
import type { ContainerProps } from '@/types'

export function Container({
  children,
  className,
  size = 'normal'
}: ContainerProps) {
  return (
    <div
      className={cn(
        'w-full mx-auto px-6 md:px-8 lg:px-12',
        {
          'xl:px-16 max-w-[1600px]': size === 'normal',
          'max-w-[1200px]': size === 'narrow',
          'max-w-full': size === 'full',
        },
        className
      )}
    >
      {children}
    </div>
  )
}
