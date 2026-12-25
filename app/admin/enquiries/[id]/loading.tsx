import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'

function Bar({ className = '' }: { className?: string }) {
  return <div className={`bg-border rounded-sm ${className}`} />
}

export default function Loading() {
  return (
    <Section background="primary">
      <Container size="narrow">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 text-sm text-text-secondary">
            <ArrowLeft className="w-4 h-4" />
            All enquiries
          </span>

          <div className="bg-background-secondary rounded-lg p-6 md:p-8 shadow-sm space-y-8 animate-pulse">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <Bar className="h-7 w-48" />
                <Bar className="h-5 w-24 rounded-full" />
              </div>
              <div className="flex gap-2">
                <Bar className="h-9 w-32" />
                <Bar className="h-9 w-20" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-1.5">
                  <Bar className="h-3 w-20" />
                  <Bar className="h-4 w-40" />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Bar className="h-4 w-24" />
              <Bar className="h-3 w-full" />
              <Bar className="h-3 w-11/12" />
              <Bar className="h-3 w-3/4" />
            </div>

            <div className="space-y-2">
              <Bar className="h-4 w-16" />
              <Bar className="h-16 w-full rounded-lg" />
            </div>

            <Bar className="h-10 w-56" />
          </div>
        </div>
      </Container>
    </Section>
  )
}
