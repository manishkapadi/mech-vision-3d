import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { industries } from '@/data/industries'
import { FinalCTA } from '@/components/home/FinalCTA'
import { PageHero } from '@/components/common/PageHero'

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Engineering solutions for automotive, manufacturing, aerospace, medical equipment, and other industries.',
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Engineering Solutions"
        highlight="Across Industries"
        description="We serve diverse sectors with specialized technical expertise and manufacturing capabilities tailored to industry-specific requirements."
      />

      {/* Industries Grid */}
      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {industries.map((industry, index) => (
              <div
                key={industry.id}
                className="bg-background-secondary rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="text-4xl font-display font-bold text-accent-primary/30">
                      {industry.id}
                    </span>
                  </div>

                  <h2 className="text-heading-medium font-display font-semibold text-text-primary">
                    {industry.name}
                  </h2>

                  <p className="text-body-medium text-text-secondary">
                    {industry.description}
                  </p>

                  <div>
                    <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
                      Typical Applications:
                    </h3>
                    <ul className="space-y-2">
                      {industry.applications.map((app, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-small text-text-secondary">
                          <span className="text-accent-primary mt-1">•</span>
                          <span className="capitalize">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Value Proposition */}
      <Section background="secondary">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <SectionHeading
              title="Industry-Specific Expertise"
              description="We understand that each industry has unique requirements, standards, and challenges."
              align="center"
            />

            <p className="text-body-medium text-text-secondary">
              Our team adapts our engineering approach to meet the specific needs of your sector, whether that's precision tolerances for aerospace components, regulatory compliance for medical devices, or rapid prototyping for consumer products.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  )
}
