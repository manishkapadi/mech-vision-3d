import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { ProjectGallery } from '@/components/portfolio/ProjectGallery'
import { FinalCTA } from '@/components/home/FinalCTA'
import { PageHero } from '@/components/common/PageHero'

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Examples of our 3D printing, scanning, and engineering design projects.',
}

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Where Ideas"
        highlight="Take Shape"
        description="From first sketch to final print — a glimpse of the parts, prototypes, and creations we've brought to life."
      />

      {/* Projects Grid */}
      <Section background="primary">
        <Container>
          <ProjectGallery />

          {/* Note about more projects */}
          <div className="mt-12 text-center">
            <p className="text-body-medium text-text-secondary">
              Some of our favourite work lives under NDA — ask us, and we'll gladly share more of what we've built.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  )
}
