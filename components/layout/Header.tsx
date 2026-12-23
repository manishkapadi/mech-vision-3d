'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { mainNav, type NavItem } from '@/config/navigation'
import { Button } from '@/components/common/Button'
import { Container } from './Container'

interface HeaderProps {
  navItems?: NavItem[]
  logoutAction?: () => Promise<void>
}

export function Header({ navItems = mainNav, logoutAction }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const hasMenu = navItems.length > 0 || Boolean(logoutAction)

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  const logoutButton = (className?: string) =>
    logoutAction && (
      <form action={logoutAction}>
        <Button type="submit" variant="outline" className={className}>
          <LogOut className="w-5 h-5" />
          Log out
        </Button>
      </form>
    )

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background-secondary/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      )}
    >
      <Container>
        <div className="flex items-center justify-between py-4 md:py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="MechVision 3D home">
            <Image
              src="/logo.svg"
              alt="MechVision 3D"
              width={300}
              height={100}
              priority
              className="h-14 md:h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-base xl:text-[17px] font-semibold tracking-wide transition-colors duration-200 hover:text-accent-primary',
                  isActive(item.href)
                    ? 'text-accent-primary'
                    : 'text-text-primary'
                )}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {logoutAction && <div className="hidden lg:block">{logoutButton()}</div>}

          {/* Mobile Menu Button */}
          {hasMenu && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-text-primary hover:text-accent-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          )}
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {hasMenu && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background-secondary border-t border-border"
          >
            <Container>
              <nav className="flex flex-col py-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'block py-2 text-xl font-semibold transition-colors duration-200',
                        isActive(item.href)
                          ? 'text-accent-primary'
                          : 'text-text-primary hover:text-accent-primary'
                      )}
                    >
                      {item.title}
                    </Link>
                  </motion.div>
                ))}
                {logoutAction && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.05 }}
                    className="pt-4"
                  >
                    {logoutButton('w-full')}
                  </motion.div>
                )}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
