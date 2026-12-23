import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import type { NavItem } from '@/config/navigation'
import { isAdmin } from '@/lib/server/admin-auth'
import { logout } from './actions'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

const ADMIN_NAV: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Enquiries', href: '/admin' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const loggedIn = await isAdmin()

  return (
    <>
      <Header
        navItems={loggedIn ? ADMIN_NAV : []}
        logoutAction={loggedIn ? logout : undefined}
      />
      <main className="min-h-screen pt-[88px] md:pt-[104px] bg-background-primary">{children}</main>
      <Footer />
    </>
  )
}
