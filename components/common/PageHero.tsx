import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'

interface PageHeroProps {
  title: string
  highlight: string
  description: string
}

export function PageHero({ title, highlight, description }: PageHeroProps) {
  return (
    <Section background="secondary" padding="normal">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-6 py-12">
          <h1 className="text-display-medium font-display font-bold text-text-primary">
            {title} <span className="text-gradient">{highlight}</span>
          </h1>
          <p className="text-body-large text-text-secondary">{description}</p>
        </div>
      </Container>
    </Section>
  )
}
