import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'default' | 'large'
  className?: string
  showArrow?: boolean
  external?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  'aria-label'?: string
  'aria-pressed'?: boolean
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'default',
  className,
  showArrow = false,
  external = false,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
}: ButtonProps) {
  const styles = cn(
    'group inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
    {
      'bg-accent-primary text-white hover:bg-accent-primary/90 hover:scale-[1.02] active:scale-[0.98]': variant === 'primary',
      'border-2 border-text-primary text-text-primary hover:bg-text-primary hover:text-white': variant === 'secondary',
      'border border-border text-text-primary hover:border-text-primary hover:bg-background-primary': variant === 'outline',
      'px-4 py-2 text-sm': size === 'small',
      'px-6 py-3 text-base': size === 'default',
      'px-8 py-4 text-lg': size === 'large',
    },
    className
  )

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />}
    </>
  )

  if (href) {
    // mailto:, tel: and absolute URLs aren't app routes, so they skip next/link.
    if (external || /^(mailto:|tel:|https?:)/.test(href)) {
      return (
        <a
          href={href}
          className={styles}
          aria-label={ariaLabel}
          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {content}
        </a>
      )
    }

    return (
      <Link href={href} className={styles} aria-label={ariaLabel} aria-pressed={ariaPressed}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles} aria-label={ariaLabel} aria-pressed={ariaPressed}>
      {content}
    </button>
  )
}
