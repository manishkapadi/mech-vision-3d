import { redirect } from 'next/navigation'
import { isAdmin } from '@/lib/server/admin-auth'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { LoginForm } from './LoginForm'

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect('/admin')

  return (
    <Section background="primary">
      <Container>
        <div className="max-w-md mx-auto bg-background-secondary rounded-lg p-8 md:p-10 shadow-sm">
          <h1 className="text-heading-medium font-display font-semibold text-text-primary mb-2">
            Admin <span className="text-gradient">Login</span>
          </h1>
          <p className="text-sm text-text-secondary mb-6">Sign in to view website enquiries.</p>
          <LoginForm />
        </div>
      </Container>
    </Section>
  )
}
